import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Shell } from '@/components/layout/Shell'
import { ThemeLangProvider } from '@/lib/theme-lang'
import { AiAgentPage } from '@/pages/AiAgentPage'
import { BlogIndexPage } from '@/pages/BlogIndexPage'
import { BlogPostPage } from '@/pages/BlogPostPage'
import { CalmPage } from '@/pages/CalmPage'
import { ComparePage } from '@/pages/ComparePage'
import { DisclosureDetailPage } from '@/pages/DisclosureDetailPage'
import { DisclosuresPage } from '@/pages/DisclosuresPage'
import { HomePage } from '@/pages/HomePage'
import { LearnPage } from '@/pages/LearnPage'
import { MarketsPage } from '@/pages/MarketsPage'
import { PortfolioPage } from '@/pages/PortfolioPage'
import { ResearchPage } from '@/pages/ResearchPage'
import { ScreenerPage } from '@/pages/ScreenerPage'
import { SimulatorPage } from '@/pages/SimulatorPage'
import { StockDetailPage } from '@/pages/StockDetailPage'
import { StocksPage } from '@/pages/StocksPage'
import { StrategyPage } from '@/pages/StrategyPage'
import { WhatsAppPage } from '@/pages/WhatsAppPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function WithShell({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>
}

export function App() {
  return (
    <ThemeLangProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/whatsapp" element={<WhatsAppPage />} />
          <Route path="/calm" element={<CalmPage />} />
          <Route
            path="/dashboard"
            element={
              <WithShell>
                <MarketsPage />
              </WithShell>
            }
          />
          <Route
            path="/markets"
            element={
              <WithShell>
                <MarketsPage />
              </WithShell>
            }
          />
          <Route
            path="/stocks"
            element={
              <WithShell>
                <StocksPage />
              </WithShell>
            }
          />
          <Route
            path="/stocks/:ticker"
            element={
              <WithShell>
                <StockDetailPage />
              </WithShell>
            }
          />
          <Route
            path="/screener"
            element={
              <WithShell>
                <ScreenerPage />
              </WithShell>
            }
          />
          <Route
            path="/compare"
            element={
              <WithShell>
                <ComparePage />
              </WithShell>
            }
          />
          <Route
            path="/simulator"
            element={
              <WithShell>
                <SimulatorPage />
              </WithShell>
            }
          />
          <Route
            path="/portfolio"
            element={
              <WithShell>
                <PortfolioPage />
              </WithShell>
            }
          />
          <Route
            path="/strategy"
            element={
              <WithShell>
                <StrategyPage />
              </WithShell>
            }
          />
          <Route
            path="/ai"
            element={
              <WithShell>
                <AiAgentPage />
              </WithShell>
            }
          />
          <Route
            path="/disclosures"
            element={
              <WithShell>
                <DisclosuresPage />
              </WithShell>
            }
          />
          <Route
            path="/disclosures/:id"
            element={
              <WithShell>
                <DisclosureDetailPage />
              </WithShell>
            }
          />
          <Route
            path="/blog"
            element={
              <WithShell>
                <BlogIndexPage />
              </WithShell>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <WithShell>
                <BlogPostPage />
              </WithShell>
            }
          />
          <Route
            path="/learn"
            element={
              <WithShell>
                <LearnPage />
              </WithShell>
            }
          />
          <Route
            path="/research"
            element={
              <WithShell>
                <ResearchPage />
              </WithShell>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeLangProvider>
  )
}

export default App
