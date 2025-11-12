import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import InteractiveChat from "@/pages/interactive-chat";
import InteractiveReflection from "@/pages/interactive-reflection";
import InteractiveProgress from "@/pages/interactive-progress";
import WordGames from "@/pages/word-games";
import RhymingGame from "@/pages/word-games/rhyming";
import SynonymGame from "@/pages/word-games/synonym";
import SortingGame from "@/pages/word-games/sorting";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/interactive-chat" component={InteractiveChat} />
      <Route path="/reflection" component={InteractiveReflection} />
      <Route path="/interactive-progress" component={InteractiveProgress} />
      <Route path="/word-games" component={WordGames} />
      <Route path="/word-games/rhyming" component={RhymingGame} />
      <Route path="/word-games/synonym" component={SynonymGame} />
      <Route path="/word-games/sorting" component={SortingGame} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
