# Posmo — MTN Hackathon UI

The Smart OS for Your Spaza Shop.

## Stack
- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:8443

## Screens
1. Splash Screen
2. Onboarding Screen 1
3. Onboarding Screen 2
4. Auth / Login Screen
5. Registration Screen

## Project Structure

```
src/
  App.tsx                        # Screen router with fade transitions
  index.css                      # Tailwind v4 + Google Fonts (Inter)
  components/
    LogoMark.tsx                 # Posmo P logo SVG mark
    Logo.tsx                     # Full logo with wordmark + MTN MoMo badge
    DesktopBrandPanel.tsx        # Dark left panel (shared on auth + registration)
  screens/
    SplashScreen.tsx
    OnboardingScreen1.tsx
    OnboardingScreen2.tsx
    AuthScreen.tsx
    RegistrationScreen.tsx
```
