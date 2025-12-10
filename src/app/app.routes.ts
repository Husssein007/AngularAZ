import { Routes } from "@angular/router";
import { authGuard } from "./core/guards/auth.guard";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () =>
      import("./features/home/home.component").then((m) => m.HomeComponent),
  },
  {
    path: "login",
    loadComponent: () =>
      import("./features/auth/login/login.component").then(
        (m) => m.LoginComponent
      ),
  },
  {
    path: "register",
    loadComponent: () =>
      import("./features/auth/register/register.component").then(
        (m) => m.RegisterComponent
      ),
  },
  {
    path: "highlights",
    loadComponent: () =>
      import("./features/highlights/highlights.component").then(
        (m) => m.HighlightsComponent
      ),
  },
  {
    path: "matches",
    loadComponent: () =>
      import("./features/matches/matches.component").then(
        (m) => m.MatchesComponent
      ),
  },
  {
    path: "teams",
    loadComponent: () =>
      import("./features/teams/teams.component").then((m) => m.TeamsComponent),
  },
  {
    path: "players",
    loadComponent: () =>
      import("./features/players/players.component").then(
        (m) => m.PlayersComponent
      ),
  },
  {
    path: "news",
    loadComponent: () =>
      import("./features/news/news.component").then((m) => m.NewsComponent),
  },
  {
    path: "admin/upload",
    loadComponent: () =>
      import("./features/admin/admin-upload.component").then(
        (m) => m.AdminUploadComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: "**",
    redirectTo: "",
  },
];
