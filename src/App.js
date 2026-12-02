import React, { useState } from 'react';
import './App.css';
import { DEFAULT_INVITATION_DATA } from './config/weddingData';
import AudioPlayer from './components/AudioPlayer';
import WeddingInvitationView from './components/Invitation/WeddingInvitationView';

/**
 * App: Main Entry Point
 * Exclusively displays the Interactive Online Wedding Invitation Suite
 * for Việt Cường & Minh Hồng (26.12.2026 Lễ Ăn Hỏi & 27.12.2026 Đại Lễ Thành Hôn).
 * Legacy Lễ Dạm Ngõ presentation has been completely deactivated.
 */
function App() {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);

  const playlist = DEFAULT_INVITATION_DATA.playlist || [];
  const activeTrack = playlist[trackIdx] || {
    url: DEFAULT_INVITATION_DATA.musicUrl,
    title: DEFAULT_INVITATION_DATA.songTitle,
    shortTitle: 'Cưới Thôi',
  };

  const handleToggleAudio = () => {
    const next = !audioPlaying;
    const audioEl = document.getElementById('wedding-bgm-audio');
    if (audioEl) {
      audioEl.volume = 0.7;
      if (next) {
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    }
    setAudioPlaying(next);
  };

  const handleNextTrack = () => {
    if (playlist.length <= 1) return;
    setTrackIdx((prev) => (prev + 1) % playlist.length);
    if (!audioPlaying) {
      setAudioPlaying(true);
    }
  };

  return (
    <div className="app-invitation-container">
      {/* Interactive Online Wedding Invitation */}
      <WeddingInvitationView
        invitationData={DEFAULT_INVITATION_DATA}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
        songTitle={activeTrack.title}
        songShortTitle={activeTrack.shortTitle}
        hasPlaylist={playlist.length > 1}
        onNextTrack={handleNextTrack}
      />

      {/* Background Wedding Music Player Playlist ("Cưới Thôi" & "Dắt Anh Về Nhà") */}
      <AudioPlayer
        isPlaying={audioPlaying}
        musicUrl={activeTrack.url}
        onEnded={playlist.length > 1 ? handleNextTrack : undefined}
      />
    </div>
  );
}

export default App;
