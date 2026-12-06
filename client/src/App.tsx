import { useState } from 'react';
import { MainMenu } from './components/MainMenu';
import { MultiplayerView } from './components/MultiplayerView';
import { SettingsModal } from './components/SettingsModal';
import { useGameSettings } from './hooks/useGameSettings';
import { useMultiplayerSocket } from './hooks/useMultiplayerSocket';
import { usePlayerProfile } from './hooks/usePlayerProfile';
import { StadiumScene } from './scenes/StadiumScene';

type ActiveScreen = 'main-menu' | 'multiplayer';

export function App() {
  const [screen, setScreen] = useState<ActiveScreen>('main-menu');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { profile, updateProfile } = usePlayerProfile();
  const { settings, updateSettings, resetSettings } = useGameSettings();
  const multiplayer = useMultiplayerSocket(profile);

  const activeCameraMode =
    screen === 'main-menu' ? 'menu-orbit' : settings.arenaCameraMode;

  return (
    <div className="app-root">
      <StadiumScene
        cameraMode={activeCameraMode}
        shadowsEnabled={settings.shadowsEnabled}
        graphicsQuality={settings.graphicsQuality}
      />

      <div
        className={`app-scrim ${screen === 'multiplayer' ? 'app-scrim--arena' : ''}`}
        aria-hidden="true"
      />

      <div
        className={`app-foreground ${
          screen === 'multiplayer' ? 'app-foreground--arena' : ''
        }`}
      >
        {screen === 'main-menu' ? (
          <MainMenu
            profile={profile}
            onUpdateProfile={updateProfile}
            connectionState={multiplayer.connectionState}
            socketId={multiplayer.socketId}
            latencyMs={multiplayer.latencyMs}
            serverStatus={multiplayer.serverStatus}
            lastError={multiplayer.lastError}
            testReport={multiplayer.testReport}
            isTesting={multiplayer.isTesting}
            onPlayMultiplayer={() => setScreen('multiplayer')}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onTestConnection={multiplayer.runConnectionTest}
            onReconnect={multiplayer.reconnect}
          />
        ) : (
          <MultiplayerView
            profile={profile}
            cameraMode={settings.arenaCameraMode}
            onChangeCameraMode={(mode) => updateSettings({ arenaCameraMode: mode })}
            connectionState={multiplayer.connectionState}
            socketId={multiplayer.socketId}
            latencyMs={multiplayer.latencyMs}
            serverStatus={multiplayer.serverStatus}
            testReport={multiplayer.testReport}
            isTesting={multiplayer.isTesting}
            onTestConnection={multiplayer.runConnectionTest}
            onReconnect={multiplayer.reconnect}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onBackToMenu={() => setScreen('main-menu')}
          />
        )}
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        settings={settings}
        onUpdate={updateSettings}
        onReset={resetSettings}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default App;
