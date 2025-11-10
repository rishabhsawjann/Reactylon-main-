import { Engine } from 'reactylon/web';
import { Scene } from 'reactylon';
import GameContent from './GameContent';
import GameUI from './GameUI';
import { useState } from 'react';

function App() {
  const [score, setScore] = useState(0);

  return (
    <>
      <Engine antialias>
        <Scene onSceneReady={scene => scene.createDefaultCameraOrLight(true, undefined, true)}>
          <GameContent onScoreChange={setScore} />
        </Scene>
      </Engine>
      <GameUI score={score} />
    </>
  );
}

export default App;