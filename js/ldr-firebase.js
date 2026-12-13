/* =========================================================
   FUNFRAME STUDIO – LDR (Long-Distance) Co-Op Room Mode
   Firebase Realtime Database Implementation
   Works on static hosting (GitHub Pages compatible)
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  // Firebase configuration - User needs to replace with their own
  const FIREBASE_CONFIG = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
  };

  let roomCode = '';
  let clientId = '';
  let firebaseDB = null;
  let roomRef = null;
  let handledRoundId = 0;
  let lastSlotCount = 0;
  let isFirebaseReady = false;

  // Generate unique client ID
  function generateClientId() {
    return 'client_' + Math.random().toString(36).substr(2, 9) + Date.now();
  }

  // Generate room code
  function generateRoomCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  // Initialize Firebase
  function initFirebase() {
    if (isFirebaseReady) return Promise.resolve();
    
    // Check if Firebase config is set
    if (FIREBASE_CONFIG.apiKey === "YOUR_API_KEY") {
      console.error('Firebase not configured. Please update FIREBASE_CONFIG in ldr-firebase.js');
      return Promise.reject(new Error('Firebase not configured'));
    }

    return new Promise((resolve, reject) => {
      // Check if Firebase SDK is loaded
      if (typeof firebase === 'undefined') {
        console.error('Firebase SDK not loaded. Add Firebase scripts to index.html');
        return reject(new Error('Firebase SDK not loaded'));
      }

      try {
        // Initialize Firebase
        if (!firebase.apps.length) {
          firebase.initializeApp(FIREBASE_CONFIG);
        }
        firebaseDB = firebase.database();
        isFirebaseReady = true;
        console.log('✅ Firebase initialized for LDR mode');
        resolve();
      } catch (error) {
        console.error('Firebase initialization error:', error);
        reject(error);
      }
    });
  }

  function updateUI(memberCount = 1) {
    const badge = document.getElementById('ldr-status-badge');
    const lobby = document.getElementById('ldr-lobby-panel');
    const active = document.getElementById('ldr-active-panel');
    const codeDisp = document.getElementById('ldr-room-code-display');
    const countEl = document.getElementById('ldr-members-count');

    const inRoom = Boolean(roomCode);
    if (lobby) lobby.classList.toggle('hidden', inRoom);
    if (active) active.classList.toggle('hidden', !inRoom);
    if (badge) {
      badge.textContent = inRoom ? `${FF.i18n.t('ldrSynced')} (${roomCode})` : FF.i18n.t('ldrSolo');
    }
    if (codeDisp) codeDisp.textContent = roomCode || '------';
    if (countEl) countEl.textContent = `👥 ${memberCount} online`;
  }

  async function syncSlotsFromRoom(slots) {
    if (!slots || slots.length === lastSlotCount) return;
    lastSlotCount = slots.length;

    const state = FF.app.state;
    const loaded = await Promise.all(
      slots.slice(0, state.shotCount).map(
        (s) =>
          new Promise((res) => {
            const img = new Image();
            img.onload = () => res(img);
            img.onerror = () => res(null);
            img.src = s.dataUrl;
          })
      )
    );
    loaded.forEach((img, idx) => {
      if (img) state.photos[idx] = img;
    });
    FF.camera.renderSlotsAndPreview();
  }

  async function runSyncedCountdownAndUpload(countdownTarget) {
    const msLeft = Math.max(500, countdownTarget - Date.now());
    const secs = Math.max(1, Math.min(4, Math.ceil(msLeft / 1000)));
    await FF.camera.runCountdown(secs);
    FF.camera.triggerScreenFlash();
    FF.camera.playShutterSound();

    const dataUrl = FF.camera.captureQuickDataUrl();
    if (dataUrl && roomRef) {
      // Upload photo to Firebase
      const photoRef = roomRef.child('photos').push();
      await photoRef.set({
        dataUrl: dataUrl,
        clientId: clientId,
        timestamp: firebase.database.ServerValue.TIMESTAMP
      });
    }
  }

  function listenToRoom() {
    if (!roomRef) return;

    // Listen to member count
    roomRef.child('members').on('value', (snapshot) => {
      const members = snapshot.val() || {};
      const count = Object.keys(members).length;
      updateUI(count);
    });

    // Listen to photos
    roomRef.child('photos').on('child_added', (snapshot) => {
      const photo = snapshot.val();
      if (photo && photo.dataUrl) {
        const state = FF.app.state;
        const slots = state.photos.filter(p => p !== null).length;
        if (slots < state.shotCount) {
          const img = new Image();
          img.onload = () => {
            state.photos[slots] = img;
            FF.camera.renderSlotsAndPreview();
          };
          img.src = photo.dataUrl;
        }
      }
    });

    // Listen to trigger events
    roomRef.child('trigger').on('value', (snapshot) => {
      const trigger = snapshot.val();
      if (trigger && trigger.roundId > handledRoundId) {
        handledRoundId = trigger.roundId;
        runSyncedCountdownAndUpload(trigger.countdownTarget);
      }
    });

    // Update presence
    const memberRef = roomRef.child('members').child(clientId);
    memberRef.set({
      joinedAt: firebase.database.ServerValue.TIMESTAMP,
      active: true
    });

    // Handle disconnect
    memberRef.onDisconnect().remove();
  }

  function stopListening() {
    if (roomRef) {
      roomRef.off();
      roomRef.child('members').child(clientId).remove();
      roomRef = null;
    }
  }

  async function createRoom() {
    try {
      await initFirebase();
      
      const code = generateRoomCode();
      clientId = generateClientId();
      
      // Create room in Firebase
      roomRef = firebaseDB.ref('rooms').child(code);
      await roomRef.set({
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        createdBy: clientId,
        active: true
      });

      roomCode = code;
      listenToRoom();
      updateUI(1);

      FF.app.toast(`✅ Room "${roomCode}" berhasil dibuat! Share kode ini ke teman Anda.`);
    } catch (err) {
      console.error('LDR create error:', err);
      if (err.message.includes('not configured')) {
        FF.app.toast('❌ LDR mode belum dikonfigurasi. Lihat FIREBASE_SETUP.md untuk panduan.');
      } else if (err.message.includes('not loaded')) {
        FF.app.toast('❌ Firebase SDK belum dimuat. Refresh halaman.');
      } else {
        FF.app.toast('❌ Gagal membuat room. ' + err.message);
      }
    }
  }

  async function joinRoom() {
    const input = document.getElementById('ldr-join-code-input');
    if (!input) return;
    
    const clean = input.value.trim().toUpperCase();
    if (clean.length !== 6) {
      FF.app.toast('❌ Kode room harus 6 karakter');
      return;
    }

    try {
      await initFirebase();
      
      clientId = generateClientId();
      
      // Check if room exists
      roomRef = firebaseDB.ref('rooms').child(clean);
      const snapshot = await roomRef.once('value');
      
      if (!snapshot.exists()) {
        FF.app.toast(`❌ Room "${clean}" tidak ditemukan`);
        return;
      }

      roomCode = clean;
      listenToRoom();
      updateUI();

      FF.app.toast(`✅ Berhasil join room "${roomCode}"!`);
    } catch (err) {
      console.error('LDR join error:', err);
      FF.app.toast(`❌ Gagal join room. ${err.message}`);
    }
  }

  async function leaveRoom() {
    if (!roomCode) return;
    
    stopListening();
    
    // Clear photos
    const state = FF.app.state;
    state.photos = [null, null, null, null];
    FF.camera.renderSlotsAndPreview();

    roomCode = '';
    clientId = '';
    handledRoundId = 0;
    lastSlotCount = 0;
    updateUI(0);

    FF.app.toast('👋 Keluar dari room LDR');
  }

  async function triggerSync() {
    if (!roomCode || !roomRef) {
      FF.app.toast('❌ Belum masuk room LDR');
      return;
    }

    try {
      const countdownTarget = Date.now() + 4000; // 4 seconds from now
      const roundId = Date.now();

      await roomRef.child('trigger').set({
        roundId: roundId,
        countdownTarget: countdownTarget,
        triggeredBy: clientId,
        timestamp: firebase.database.ServerValue.TIMESTAMP
      });

      FF.app.toast('📸 Countdown dimulai untuk semua member!');
    } catch (err) {
      console.error('LDR trigger error:', err);
      FF.app.toast('❌ Gagal trigger sync shoot. ' + err.message);
    }
  }

  function init() {
    updateUI(0);

    const createBtn = document.getElementById('ldr-create-btn');
    const joinBtn = document.getElementById('ldr-join-btn');
    const leaveBtn = document.getElementById('ldr-leave-btn');
    const triggerBtn = document.getElementById('ldr-trigger-btn');
    const joinInput = document.getElementById('ldr-join-code-input');

    if (createBtn) createBtn.addEventListener('click', createRoom);
    if (joinBtn) joinBtn.addEventListener('click', joinRoom);
    if (leaveBtn) leaveBtn.addEventListener('click', leaveRoom);
    if (triggerBtn) triggerBtn.addEventListener('click', triggerSync);
    
    if (joinInput) {
      joinInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') joinRoom();
      });
    }
  }

  FF.ldr = {
    init,
    createRoom,
    joinRoom,
    leaveRoom,
    triggerSync,
    isInRoom: () => Boolean(roomCode)
  };
})(window);
