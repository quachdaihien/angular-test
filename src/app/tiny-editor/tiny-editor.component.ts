import { Component, OnInit, AfterViewInit, OnDestroy } from "@angular/core";

declare var tinymce: any;

@Component({
  selector: "app-tiny-editor",
  templateUrl: "./tiny-editor.component.html",
  styleUrls: ["./tiny-editor.component.css"],
})
export class TinyEditorComponent implements OnInit, AfterViewInit, OnDestroy {
  content: string = "";
  isReady: boolean = false;
  private editor: any;

  constructor() {}

  ngOnInit(): void {
    // Initialize component
    console.log("Initializing TinyMCE component");
  }

  ngAfterViewInit(): void {
    // Load TinyMCE script and initialize
    this.loadTinyMCE();
  }

  ngOnDestroy(): void {
    // Clean up TinyMCE instance
    if (this.editor) {
      tinymce.remove(this.editor);
    }
  }

  private loadTinyMCE(): void {
    // Check if TinyMCE is already loaded
    if (typeof tinymce !== "undefined") {
      this.initializeTinyMCE();
      return;
    }

    // Load TinyMCE from CDN
    const script = document.createElement("script");
    script.src =
      "https://cdn.tiny.cloud/1/0uebqskb5ylz0u15qdv0itkhlyjzxmburrfxzzutrbsg5f9n/tinymce/8/tinymce.min.js";
    script.referrerPolicy = "origin";
    script.crossOrigin = "anonymous";
    script.onload = () => {
      this.initializeTinyMCE();
    };
    script.onerror = () => {
      console.error("Failed to load TinyMCE");
      this.isReady = true; // Show error state
    };
    document.head.appendChild(script);
  }

  private initializeTinyMCE(): void {
    const config = {
      selector: "#tinymce-container",
      height: 500,
      menubar: false,
      plugins: [
        "advlist",
        "autolink",
        "lists",
        "link",
        "image",
        "image_upload",
        "charmap",
        "preview",
        "anchor",
        "searchreplace",
        "visualblocks",
        "code",
        "fullscreen",
        "insertdatetime",
        "media",
        "table",
        "help",
        "wordcount",
      ],
      toolbar:
        "undo redo | blocks | " +
        "bold italic forecolor | alignleft aligncenter " +
        "alignright alignjustify | bullist numlist outdent indent | " +
        "image | removeformat | help",
      content_style:
        "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
      branding: false,
      promotion: false,
      // Cấu hình image plugin
      image_advtab: true,
      image_uploadtab: true,
      image_upload_handler: (blobInfo: any, success: any, failure: any) => {
        this.handleImageUpload(blobInfo, success, failure);
      },
      // Cấu hình khác cho image
      image_caption: true,
      image_title: true,
      image_description: true,
      image_dimensions: true,
      image_class_list: [
        { title: "Responsive", value: "img-responsive" },
        { title: "Thumbnail", value: "img-thumbnail" },
      ],
      file_picker_types: "image",
      file_picker_callback: (callback: any, value: any, meta: any) => {
        if (meta.filetype === "image") {
          const input = document.createElement("input");
          input.setAttribute("type", "file");
          input.setAttribute("accept", "image/*");
          input.click();

          input.onchange = () => {
            const file = input.files?.[0];
            if (file) {
              this.handleFileUpload(file, callback);
            }
          };
        }
      },
      setup: (editor: any) => {
        this.editor = editor;
        editor.on("init", () => {
          this.isReady = true;
          console.log("TinyMCE initialized successfully");
        });
        editor.on("change", () => {
          this.content = editor.getContent();
          this.onContentChange(this.content);
        });
      },
    };

    tinymce.init(config);
  }
  // Thêm method xử lý file upload
  private handleFileUpload(file: File, callback: any): void {
    const formData = new FormData();
    formData.append("file", file);

    fetch("/api/upload-image", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.success) {
          callback(result.url, { title: file.name });
        } else {
          console.error("Upload failed");
        }
      })
      .catch((error) => {
        console.error("Upload failed:", error);
      });
  }

  // Thêm method xử lý upload image
  private handleImageUpload(blobInfo: any, success: any, failure: any): void {
    // Tạo FormData để upload
    const formData = new FormData();
    formData.append("file", blobInfo.blob(), blobInfo.filename());

    // Gọi API upload (thay thế bằng endpoint thực tế)
    fetch("/api/upload-image", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.success) {
          success(result.url); // Trả về URL của image đã upload
        } else {
          failure("Upload failed");
        }
      })
      .catch((error) => {
        failure("Upload failed: " + error.message);
      });
  }

  onContentChange(content: string): void {
    this.content = content;
    console.log("Content changed:", content);
  }

  saveContent(): void {
    if (this.editor) {
      this.content = this.editor.getContent();
    }
    console.log("Saving content:", this.content);
    alert("Content saved! (Check console for details)");
  }

  clearContent(): void {
    if (this.editor) {
      this.editor.setContent("");
      this.content = "";
    } else {
      this.content = "";
    }
    console.log("Content cleared");
  }
}
