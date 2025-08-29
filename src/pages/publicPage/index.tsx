import { useEffect, useRef, useState } from "react";
import type { Editor } from "grapesjs";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import plugin from "grapesjs-preset-webpage";
import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { ROUTES } from "@/routes";

interface TextBlockAttributes {
  class?: string;
}

interface SelectedComponent {
  removeClass: (classes: string) => void;
  addClass: (className: string) => void;
  set: (key: string, value: any) => void;
  get: (key: string) => TextBlockAttributes;
  getAttributes: () => Record<string, any>;
}

const PublicPage = () => {
  const [editor, setEditor] = useState<Editor | null>(null);
  const editorRef = useRef<Editor>(null);
  const [selectedAvatar, setSelectedAvatar] =
    useState<SelectedComponent | null>(null);
  // const [reloadTemplate, setReloadTemplate] = useState(false);

  const [avatarSrc, setAvatarSrc] = useState("");

  console.log(editor);
  console.log(selectedAvatar, avatarSrc);
  useEffect(() => {
    if (!editorRef.current) {
      const editorInstance = grapesjs.init({
        container: "#gjs",
        fromElement: false,
        height: "100%",
        width: "auto",
        storageManager: false,
        blockManager: { appendTo: "#blocks" },
        plugins: [plugin],
        panels: {
          defaults: [
            { id: "panel-devices", el: ".panel__devices", buttons: [] },
          ],
        },
        canvas: { styles: ["/src/index.css"] },
      });

      // Header Block
      editorInstance.BlockManager.add("header-block", {
        label: "📋 Header",
        content: {
          type: "header",
          components: [
            {
              type: "header-banner",
              components: [
                {
                  type: "container",
                  attributes: { class: "container-width" },
                  components: [
                    {
                      type: "logo-container",
                      components: [
                        {
                          type: "logo",
                          content: "Company Logo",
                          attributes: { class: "logo" },
                        },
                      ],
                    },
                    {
                      type: "menu",
                      components: [
                        { type: "menu-item", content: "Home" },
                        { type: "menu-item", content: "About" },
                        { type: "menu-item", content: "Contact" },
                      ],
                    },
                    { type: "lead-title", content: "Main Heading" },
                    { type: "sub-lead-title", content: "Sub Heading" },
                    { type: "lead-btn", content: "Call to Action" },
                  ],
                },
              ],
            },
          ],
        },
        category: "Sections",
      });

      // Card Block
      editorInstance.BlockManager.add("card-block", {
        label: "🃏 Card",
        content: {
          type: "card",
          components: [
            {
              type: "card-header",
              attributes: { class: "card-header" },
            },
            {
              type: "card-body",
              components: [
                { type: "card-title", content: "Card Title" },
                { type: "card-sub-title", content: "Subtitle" },
                { type: "card-desc", content: "Description" },
              ],
            },
          ],
        },
        category: "Components",
      });

      // Team Member Block
      editorInstance.BlockManager.add("team-block", {
        label: "👤 Team Member",
        content: {
          type: "badge",
          components: [
            { type: "badge-header" },
            {
              type: "image",
              attributes: {
                class: "badge-avatar",
                src: "https://via.placeholder.com/150",
              },
            },
            {
              type: "badge-body",
              components: [
                { type: "badge-name", content: "John Doe" },
                { type: "badge-role", content: "Position" },
                { type: "badge-desc", content: "Description" },
              ],
            },
            {
              type: "badge-foot",
              components: [
                { type: "badge-link", content: "f" },
                { type: "badge-link", content: "t" },
                { type: "badge-link", content: "ln" },
              ],
            },
          ],
        },
        category: "Components",
      });

      // Footer Block
      editorInstance.BlockManager.add("footer-block", {
        label: "🦶 Footer",
        content: {
          type: "footer",
          components: [
            {
              type: "container",
              attributes: { class: "container-width" },
              components: [
                {
                  type: "footer-container",
                  components: [
                    {
                      type: "foot-lists",
                      components: [
                        {
                          type: "foot-list",
                          components: [
                            { type: "foot-list-title", content: "Category" },
                            { type: "foot-list-item", content: "Item 1" },
                            { type: "foot-list-item", content: "Item 2" },
                          ],
                        },
                      ],
                    },
                    {
                      type: "form-sub",
                      components: [
                        {
                          type: "sub-input",
                          attributes: { placeholder: "Name" },
                        },
                        {
                          type: "sub-input",
                          attributes: { placeholder: "Email" },
                        },
                        { type: "sub-btn", content: "Submit" },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        category: "Sections",
      });

      editorInstance.DomComponents.addType("text", {
        model: {
          defaults: {
            traits: [
              {
                type: "select",
                label: "Size",
                name: "size",
                options: [
                  { id: "small", value: "text-small", name: "Small" },
                  { id: "medium", value: "text-medium", name: "Medium" },
                  { id: "large", value: "text-large", name: "Large" },
                ],
                changeProp: true,
              },
            ],
          },
        },
      });

      editorInstance.on("component:selected", (component) => {
        if (component.is("image")) {
          setSelectedAvatar(component);
          setAvatarSrc(component.getAttributes().src || "");
        } else {
          setSelectedAvatar(null);
        }
      });

      // Load initial template
      const savedContent = localStorage.getItem("MyPage");
      if (savedContent) {
        editorInstance.setComponents(JSON.parse(savedContent).components);
      } else {
        editorInstance.setComponents(`
         <div class="template">
    <header class="header-banner">
      <div id="i37y" class="container-width">
        <div class="logo-container">
          <div class="logo">GrapesJS
          </div>
        </div>
        <nav class="menu">
          <div class="menu-item">BUILDER
          </div>
          <div class="menu-item">TEMPLATE
          </div>
          <div id="i0xtt" class="menu-item">WnmEB
          </div>
        </nav>
        <div class="clearfix">
        </div>
        <div class="lead-title">Build your templates without coding
        </div>
        <div class="sub-lead-title">All text blocks could be edited easily with double clicking on it. You can create new text blocks with the command from the left panel
        </div>
        <div class="lead-btn">Hover me
        </div>
      </div>
    </header>
    <section class="flex-sect">
      <div class="container-width">
        <div class="flex-title">Flex is the new black
        </div>
        <div id="iv1er" class="flex-desc">iuuiiuiui
        </div>
        <div class="cards">
          <div class="card">
            <div class="card-header">
            </div>
            <div class="card-body">
              <div class="card-title">Title one
              </div>
              <div class="card-sub-title">Subtitle one
              </div>
              <div class="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header ch2">
            </div>
            <div class="card-body">
              <div class="card-title">Title two
              </div>
              <div class="card-sub-title">Subtitle two
              </div>
              <div class="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header ch3">
            </div>
            <div class="card-body">
              <div class="card-title">Title three
              </div>
              <div class="card-sub-title">Subtitle three
              </div>
              <div class="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header ch4">
            </div>
            <div class="card-body">
              <div class="card-title">Title four
              </div>
              <div class="card-sub-title">Subtitle four
              </div>
              <div class="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header ch5">
            </div>
            <div class="card-body">
              <div class="card-title">Title five
              </div>
              <div class="card-sub-title">Subtitle five
              </div>
              <div class="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-header ch6">
            </div>
            <div class="card-body">
              <div class="card-title">Title six
              </div>
              <div class="card-sub-title">Subtitle six
              </div>
              <div class="card-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="am-sect">
      <div class="container-width">
        <div class="am-container">
          <img src="/src/assets/images/demos/phone-app.png" id="it0ji" class="img-phone"/>
          <div class="am-content">
            <div class="am-pre">ASSET MANAGER
            </div>
            <div class="am-title">Manage your images with Asset Manager
            </div>
            <div class="am-desc">You can create image blocks with the command from the left panel and edit them with double click
            </div>
            <div class="am-post">Image uploading is not allowed in this demo
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="blk-sect">
      <div class="container-width">
        <div class="blk-title">Blocks
        </div>
        <div class="blk-desc">Each element in HTML page could be seen as a block. On the left panel you could find different kind of blocks that you can create, move and style
        </div>
        <div class="price-cards">
          <div class="price-card-cont">
            <div class="price-card">
              <div class="pc-title">Starter
              </div>
              <div class="pc-desc">Some random list
              </div>
              <div class="pc-feature odd-feat">+ Starter feature 1
              </div>
              <div class="pc-feature">+ Starter feature 2
              </div>
              <div class="pc-feature odd-feat">+ Starter feature 3
              </div>
              <div class="pc-feature">+ Starter feature 4
              </div>
              <div class="pc-amount odd-feat">$ 9,90/mo
              </div>
            </div>
          </div>
          <div class="price-card-cont">
            <div class="price-card pc-regular">
              <div class="pc-title">Regular
              </div>
              <div class="pc-desc">Some random list
              </div>
              <div class="pc-feature odd-feat">+ Regular feature 1
              </div>
              <div class="pc-feature">+ Regular feature 2
              </div>
              <div class="pc-feature odd-feat">+ Regular feature 3
              </div>
              <div class="pc-feature">+ Regular feature 4
              </div>
              <div class="pc-amount odd-feat">$ 19,90/mo
              </div>
            </div>
          </div>
          <div class="price-card-cont">
            <div class="price-card pc-enterprise">
              <div class="pc-title">Enterprise
              </div>
              <div class="pc-desc">Some random list
              </div>
              <div class="pc-feature odd-feat">+ Enterprise feature 1
              </div>
              <div class="pc-feature">+ Enterprise feature 2
              </div>
              <div class="pc-feature odd-feat">+ Enterprise feature 3
              </div>
              <div class="pc-feature">+ Enterprise feature 4
              </div>
              <div class="pc-amount odd-feat">$ 29,90/mo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="bdg-sect">
      <div class="container-width">
        <h1 class="bdg-title">The team
        </h1>
        <div class="badges">
          <div class="badge">
            <div class="badge-header">
            </div>
            <img src="/src/assets/images/demos/team1.jpg" class="badge-avatar"/>
            <div class="badge-body">
              <div class="badge-name">Adam Smith
              </div>
              <div class="badge-role">CEO
              </div>
              <div class="badge-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore ipsum dolor sit
              </div>
            </div>
            <div class="badge-foot">
              <span class="badge-link">f</span>
              <span class="badge-link">t</span>
              <span class="badge-link">ln</span>
            </div>
          </div>
          <div class="badge">
            <div class="badge-header">
            </div>
            <img src="/src/assets/images/demos/team2.jpg" class="badge-avatar"/>
            <div class="badge-body">
              <div class="badge-name">John Black
              </div>
              <div class="badge-role">Software Engineer
              </div>
              <div class="badge-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore ipsum dolor sit
              </div>
            </div>
            <div class="badge-foot">
              <span class="badge-link">f</span>
              <span class="badge-link">t</span>
              <span class="badge-link">ln</span>
            </div>
          </div>
          <div class="badge">
            <div class="badge-header">
            </div>
            <img src="/src/assets/images/demos/team3.jpg" class="badge-avatar"/>
            <div class="badge-body">
              <div class="badge-name">Jessica White
              </div>
              <div class="badge-role">Web Designer
              </div>
              <div class="badge-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore ipsum dolor sit
              </div>
            </div>
            <div class="badge-foot">
              <span class="badge-link">f</span>
              <span class="badge-link">t</span>
              <span class="badge-link">ln</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <footer class="footer-under">
      <div class="container-width">
        <div class="footer-container">
          <div class="foot-lists">
            <div class="foot-list">
              <div class="foot-list-title">About us
              </div>
              <div class="foot-list-item">Contact
              </div>
              <div class="foot-list-item">Events
              </div>
              <div class="foot-list-item">Company
              </div>
              <div class="foot-list-item">Jobs
              </div>
              <div class="foot-list-item">Blog
              </div>
            </div>
            <div class="foot-list">
              <div class="foot-list-title">Services
              </div>
              <div class="foot-list-item">Education
              </div>
              <div class="foot-list-item">Partner
              </div>
              <div class="foot-list-item">Community
              </div>
              <div class="foot-list-item">Forum
              </div>
              <div class="foot-list-item">Download
              </div>
              <div class="foot-list-item">Upgrade
              </div>
            </div>
            <div class="clearfix">
            </div>
          </div>
          <div class="form-sub">
            <div class="foot-form-cont">
              <div class="foot-form-title">Subscribe
              </div>
              <div class="foot-form-desc">Subscribe to our newsletter to receive exclusive offers and the latest news
              </div>
              <input type="text" name="name" placeholder="Name" class="sub-input"/>
              <input type="text" name="email" placeholder="Email" class="sub-input"/>
              <button type="button" class="sub-btn">Submit</button>
            </div>
          </div>
        </div>
      </div>
      <div class="copyright">
        <div class="container-width">
          <div class="made-with">
            made with GrapesJS
          </div>
          <div class="foot-social-btns">facebook twitter linkedin mail
          </div>
          <div class="clearfix">
          </div>
        </div>
      </div>
    </footer>
</div>
        `);
      }

      editorInstance.on("load", () => {
        // Customize editor UI
        document.querySelectorAll(".gjs-caret-icon").forEach((icon) => {
          (icon as HTMLElement).style.display = "none";
        });
      });

      editorRef.current = editorInstance;
      setEditor(editorInstance);
    }

    return () => {
      editorRef.current?.destroy();
      editorRef.current = null;
    };
  }, []);

  // const handleSave = () => {
  //   if (editorRef.current) {
  //     const components = editorRef.current.getComponents();
  //     localStorage.setItem(
  //       "MyPage",
  //       JSON.stringify({ components: components.toJSON() })
  //     );
  //     setReloadTemplate((prev) => !prev);
  //   }
  // };

  // const handleAvatarChange = (src: string) => {
  //   if (selectedAvatar) {
  //     selectedAvatar.set("src", src);
  //     setAvatarSrc(src);
  //   }
  // };

  // const handleClearEditor = () => {
  //   if (editorRef.current) {
  //     editorRef.current.DomComponents.clear();
  //     localStorage.removeItem("MyPage");
  //     setReloadTemplate((prev) => !prev);
  //   }
  // };

  return (
    <DashboardLayout
      paths={[
        { name: "Dashboard", path: ROUTES.HOME },
        { name: "Page Builder", path: ROUTES.PUBLISH },
      ]}
    >
      <div className={"GrapesJsApp flex w-full"}>
        {/* <div
          className={
            "fixed right-4 top-4 z-50 flex gap-2 p-4 bg-white shadow-md rounded-md"
          }
        >
          {selectedAvatar && (
            <Input
              value={avatarSrc}
              onChange={(e) => handleAvatarChange(e.target.value)}
              placeholder={"Image URL"}
              className={"w-64"}
            />
          )}

          <Button
            variant={"destructive"}
            size={"icon"}
            onClick={handleClearEditor}
          >
            <TrashIcon className={"h-4 w-4"} />
          </Button>
          <Button onClick={handleSave}>{"Save"}</Button>
        </div> */}

        <div className={"flex w-full h-screen"}>
          <div className={"w-64 p-4 border-r"}>
            <h3 className={"text-lg font-bold mb-4"}>{"Blocks"}</h3>
            <div id={"blocks"} className={"space-y-2"}>
              {/* Blocks will be automatically added here by GrapesJS */}
            </div>
          </div>

          <div className={"flex-1 relative"}>
            <div id={"gjs"} className={"h-full w-full"} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PublicPage;
