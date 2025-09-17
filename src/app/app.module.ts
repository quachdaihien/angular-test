import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { AppComponent } from "./app.component";
import { EditorComponent } from "./editor/editor.component";
import { AppRoutingModule } from "./app-routing.module";
import { HomeComponent } from "./home/home.component";
import { TinyEditorComponent } from "./tiny-editor/tiny-editor.component";

@NgModule({
  declarations: [
    AppComponent,
    EditorComponent,
    HomeComponent,
    TinyEditorComponent,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
