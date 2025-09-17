import { Component } from "@angular/core";

@Component({
  selector: "app-editor",
  templateUrl: "./editor.component.html",
  styleUrls: ["./editor.component.css"],
})
export class EditorComponent {
  content: string = "";
  fontSize: number = 16;
  fontFamily: string = "Arial";
  isBold: boolean = false;
  isItalic: boolean = false;
  isUnderline: boolean = false;
  textColor: string = "#000000";
  backgroundColor: string = "#ffffff";
  images: string[] = [];
  isPreviewMode: boolean = false;

  get wordCount(): number {
    if (!this.content || this.content.trim() === "") {
      return 0;
    }
    return this.content
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;
  }

  onContentChange(event: any) {
    this.content = event.target.value;
  }

  toggleBold() {
    this.isBold = !this.isBold;
  }

  toggleItalic() {
    this.isItalic = !this.isItalic;
  }

  toggleUnderline() {
    this.isUnderline = !this.isUnderline;
  }

  clearContent() {
    this.content = "";
    this.images = [];
  }

  saveContent() {
    // In a real application, you would save to a backend service
    console.log("Saving content:", this.content);
    console.log("Images:", this.images);
    alert("Content saved! (Check console for details)");
  }

  onImageUpload(event: any) {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const imageData = e.target.result;
        this.images.push(imageData);
        this.insertImageAtCursor(imageData);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Vui lòng chọn file ảnh hợp lệ!");
    }
  }

  insertImageAtCursor(imageData: string) {
    const imageTag = `\n[IMG:${this.images.length - 1}]\n`;
    this.content += imageTag;
  }

  removeImage(index: number) {
    this.images.splice(index, 1);
    // Remove image tags from content
    this.content = this.content.replace(
      new RegExp(`\\[IMG:${index}\\]`, "g"),
      ""
    );
    // Update remaining image references
    for (let i = index; i < this.images.length; i++) {
      this.content = this.content.replace(
        new RegExp(`\\[IMG:${i + 1}\\]`, "g"),
        `[IMG:${i}]`
      );
    }
  }

  getImageByIndex(index: number): string {
    return this.images[index] || "";
  }

  getFormattedContent(): string {
    if (!this.content) return "";

    let formattedContent = this.content;

    // Replace image tags with actual images
    const imageTagRegex = /\[IMG:(\d+)\]/g;
    formattedContent = formattedContent.replace(
      imageTagRegex,
      (match, index) => {
        const imageIndex = parseInt(index);
        const imageData = this.getImageByIndex(imageIndex);
        if (imageData) {
          return `<div class="image-container">
          <img src="${imageData}" alt="Uploaded image" class="content-image" />
          <button class="remove-image-btn" onclick="this.parentElement.remove()" title="Xóa ảnh">×</button>
        </div>`;
        }
        return match;
      }
    );

    // Convert line breaks to HTML
    formattedContent = formattedContent.replace(/\n/g, "<br>");

    return formattedContent;
  }
}
