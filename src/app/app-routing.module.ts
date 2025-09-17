import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { EditorComponent } from "./editor/editor.component";
import { TinyEditorComponent } from "./tiny-editor/tiny-editor.component";

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "editor", component: EditorComponent },
  { path: "tiny-editor", component: TinyEditorComponent },
  { path: "**", redirectTo: "" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
