import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "@/components/Navigation";

import Home from "@/pages/Home";
import Matches from "@/pages/Matches";
import Groups from "@/pages/Groups";
import Tech from "@/pages/Tech";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="relative z-10">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/matches" component={Matches} />
        <Route path="/groups" component={Groups} />
        <Route path="/tech" component={Tech} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30">
        <Navigation />
        <Router />
        <Toaster />
        
        {/* Global background effects */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default App;
