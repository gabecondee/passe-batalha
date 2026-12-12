import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { GameProvider } from "@/contexts/GameContext";
import { BossProvider } from "@/contexts/BossContext";
import { ThemeProvider } from "next-themes";
import { lazy, Suspense } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Landing from "./pages/Landing";
import Index from "./pages/Index";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Skills from "./pages/Skills";
import Missions from "./pages/Missions";
import MissionDetail from "./pages/MissionDetail";
import Inventory from "./pages/Inventory";
import Resources from "./pages/Resources";
import Diet from "./pages/Diet";
import MealDetail from "./pages/MealDetail";
import Ranking from "./pages/Ranking";
import Profile from "./pages/Profile";
import SettingsHub from "./pages/settings/SettingsHub";
import ProfileSettings from "./pages/settings/ProfileSettings";
import GameplaySettings from "./pages/settings/GameplaySettings";
import AppearanceSettings from "./pages/settings/AppearanceSettings";
import IntegrationsSettings from "./pages/settings/IntegrationsSettings";
import StatisticsSettings from "./pages/settings/StatisticsSettings";
import FragmentsSettings from "./pages/settings/FragmentsSettings";
import SupportSettings from "./pages/settings/SupportSettings";
import AccountSettings from "./pages/settings/AccountSettings";
import LegalSettings from "./pages/settings/LegalSettings";
import { GlobalAchievementPopup } from "@/components/achievements/GlobalAchievementPopup";
import Bosses from "./pages/Bosses";
import BossDetail from "./pages/BossDetail";
import Training from "./pages/Training";
import TrainingDay from "./pages/TrainingDay";
import Shop from "./pages/Shop";
import Agenda from "./pages/Agenda";
import Achievements from "./pages/Achievements";
import Journal from "./pages/Journal";
import NotFound from "./pages/NotFound";
import OnboardingPreview from "./pages/OnboardingPreview";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import InactiveSubscription from "./pages/InactiveSubscription";
const queryClient = new QueryClient();

const UiShowcase = import.meta.env.DEV ? lazy(() => import("./pages/UiShowcase")) : null;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <GameProvider>
            <BossProvider>
            <Toaster />
            <Sonner />
            <ErrorBoundary>
              <BrowserRouter>
              <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/login" element={<Index initialAuthView="login" />} />
              <Route path="/app" element={<ProtectedRoute><Index /></ProtectedRoute>} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/onboarding-preview" element={<OnboardingPreview />} />
              <Route path="/assinatura-inativa" element={<InactiveSubscription />} />
              <Route path="/skills" element={<ProtectedRoute><Skills /></ProtectedRoute>} />
              <Route path="/missions" element={<ProtectedRoute><Missions /></ProtectedRoute>} />
              <Route path="/missions/:id" element={<ProtectedRoute><MissionDetail /></ProtectedRoute>} />
              <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
              <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
              <Route path="/diet" element={<ProtectedRoute><Diet /></ProtectedRoute>} />
              <Route path="/diet/meal/:id" element={<ProtectedRoute><MealDetail /></ProtectedRoute>} />
              <Route path="/ranking" element={<ProtectedRoute><Ranking /></ProtectedRoute>} />
              <Route path="/bosses" element={<ProtectedRoute><Bosses /></ProtectedRoute>} />
              <Route path="/bosses/:id" element={<ProtectedRoute><BossDetail /></ProtectedRoute>} />
              <Route path="/training" element={<ProtectedRoute><Training /></ProtectedRoute>} />
              <Route path="/training/:day" element={<ProtectedRoute><TrainingDay /></ProtectedRoute>} />
              <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
              <Route path="/agenda" element={<ProtectedRoute><Agenda /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/achievements" element={<ProtectedRoute><Achievements /></ProtectedRoute>} />
              <Route path="/journal" element={<ProtectedRoute><Journal /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><SettingsHub /></ProtectedRoute>} />
              <Route path="/settings/profile" element={<ProtectedRoute><ProfileSettings /></ProtectedRoute>} />
              <Route path="/settings/gameplay" element={<ProtectedRoute><GameplaySettings /></ProtectedRoute>} />
              <Route path="/settings/appearance" element={<ProtectedRoute><AppearanceSettings /></ProtectedRoute>} />
              <Route path="/settings/integrations" element={<ProtectedRoute><IntegrationsSettings /></ProtectedRoute>} />
              <Route path="/settings/data" element={<Navigate to="/settings/account" replace />} />
              <Route path="/settings/statistics" element={<ProtectedRoute><StatisticsSettings /></ProtectedRoute>} />
              <Route path="/settings/fragments" element={<ProtectedRoute><FragmentsSettings /></ProtectedRoute>} />
              <Route path="/settings/support" element={<ProtectedRoute><SupportSettings /></ProtectedRoute>} />
              <Route path="/settings/account" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />
              <Route path="/settings/legal" element={<ProtectedRoute><LegalSettings /></ProtectedRoute>} />
              {UiShowcase && <Route path="/__ui" element={<Suspense fallback={<p role="status">Carregando</p>}><UiShowcase /></Suspense>} />}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <GlobalAchievementPopup />
          </BrowserRouter>
          </ErrorBoundary>
          </BossProvider>
          </GameProvider>
        </ThemeProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
