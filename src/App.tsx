import { useState } from 'react'
import SplashScreen from './screens/SplashScreen'
import OnboardingScreen1 from './screens/OnboardingScreen1'
import OnboardingScreen2 from './screens/OnboardingScreen2'
import AuthScreen from './screens/AuthScreen'
import RegistrationScreen from './screens/RegistrationScreen'

export type Screen = 'splash' | 'onboarding1' | 'onboarding2' | 'auth' | 'registration'

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [fading, setFading] = useState(false)

  function navigate(to: Screen) {
    setFading(true)
    setTimeout(() => {
      setScreen(to)
      setFading(false)
    }, 200)
  }

  return (
    <div
      className="min-h-screen"
      style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.2s ease' }}
    >
      {screen === 'splash' && (
        <SplashScreen onGetStarted={() => navigate('onboarding1')} />
      )}
      {screen === 'onboarding1' && (
        <OnboardingScreen1
          onContinue={() => navigate('onboarding2')}
          onSkip={() => navigate('auth')}
        />
      )}
      {screen === 'onboarding2' && (
        <OnboardingScreen2
          onContinue={() => navigate('auth')}
          onSkip={() => navigate('auth')}
        />
      )}
      {screen === 'auth' && (
        <AuthScreen
          onPhoneNumber={() => navigate('registration')}
          onEmail={() => navigate('registration')}
          onLogin={() => navigate('registration')}
          onBack={() => navigate('onboarding2')}
        />
      )}
      {screen === 'registration' && (
        <RegistrationScreen
          onBack={() => navigate('auth')}
          onSuccess={() => navigate('splash')}
        />
      )}
    </div>
  )
}
