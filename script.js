/* =========================================================
   1. YOUR CONTENT: edit everything in this block
   ========================================================= */
const PORTFOLIO = {
  name: "Kyra Husen",
  role: "Artist, Bioengineer & Maker",
  seats: true,   // true = project cards look like orange & yellow subway seats; false = the original cards

  // Your conductor. By default it's a backlit silhouette; tweak the options to match you,
  // or set `image` to a portrait or illustration of yourself (e.g. "img/me.png").
  conductor: {
    image: "",
    photo: "img/me.JPG",
    hairStyle: "ponytail", // "ponytail" | "long" | "short"
    cap: true,             // the conductor's cap
    glasses: false,
    beard: false,
    greeting: "Meet Kyra!",
  },

  // The conductor's cab (lead car) = your About page
  about: {
    color: "#f1ece6",
    letter: "K",          // the route letter in the glowing circle on the front of the train
    heading: "Hi, my name is Kyra!", // wrap words in *stars* to make them italic
    bio: ["After finishing my bachelor's in Biological Engineering at Cornell University, I wanted to pursue something where I could express myself more, which led me to an MFA in Design and Technology at Parsons.",
      "I've always been fascinated with the physical environment. It's the reason I pursued bioengineering in the first place. To me, bioengineering is a way to create more environmentally friendly materials. Now, in my MFA, I am approaching that same fascination from a different angle, focusing on what it means to appreciate our surroundings on a daily basis. What can I do as an artist to help others appreciate their physical surroundings more?",
    ],
    facts: [
      { label: "Based in", value: "Manhattan, NY" },
      { label: "Currently", value: "Looking for a Summer 2027 internship" },
      { label: "Commute", value: "The L. Still figuring out how to volunteer for L Train Thanksgiving." },
    ],
    skills: [
      // photo, film & writing
      "Photography & Videography", "35mm Film Photography", "Filmmaking", "Editorial & Fashion Photography", "Art Direction", "Writing",
      "Lightroom", "Premiere Pro", "Photoshop",
      // design & research
      "Prototyping", "User Research", "Participatory Design", "Public Intervention", "Character Design",
      // code & electronics
      "p5.js", "JavaScript", "HTML & CSS", "Arduino", "Physical Computing",
      // making
      "Grasshopper", "3D Printing", "Laser Cutting", "Woodworking", "Sewing", "Patternmaking", "Printmaking",
      // sound
      "DJing",
      // science
      "Biomaterials", "Bioinspired Design", "Biomimetics", "Thermogravimetric Analysis (TGA)", "Differential Scanning Calorimetry (DSC)",
    ],
    links: [
      { label: "Email", href: "mailto:kyrahusen@gmail.com,husek870@newschool.edu" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kyra-husen/" },
      { label: "Résumé", href: "https://drive.google.com/file/d/1k3AmHOfGWNoS3jV32wE8gAzlZ35GeeaY/view?usp=sharing" },
    ],
  },

  // One subway car per category. Add, remove or reorder freely.
  //
  // Each project can have:
  //   title, year, tags          shown on the card and in the project window
  //   description                one or two lines on the card
  //   body                       the full write-up in the project window: a list of paragraphs
  //   embed                      a live sketch or video that plays in the project window
  //   textFirst: true            show the writing above the video instead of below it
  //   images                     a list of images (or videos: .mp4 / .mov) for the window: "img/a.jpg" or { src: "img/a.jpg", caption: "..." }
  //   cover                      the card's image (if left out, the first image is used)
  //   link, linkLabel            optional button in the window that opens the original elsewhere
  //   collaborators              the people you made it with, shown in their own section in the project window:
  //                              "Name", or { name: "Name", role: "what they did", link: "https://..." }
  // Each car gets an accent color from the site palette (orange, teal, pink, blue); colors can repeat.
  lines: [
    {
      id: "photo-film",
      color: "#f08a3c",
      title: "Photo & Film",
      short: "Photo & Film",
      projects: [
        {
          title: "Love Should Change You.",
          year: "2026",
          description: "A short film accompanying a poem about love.",
          body: ["When I made this film, I felt especially compelled to make a piece about love. I realized I had been avoiding the subject because I was afraid I couldn't do the love I'd experienced justice. The challenge was to capture the joy of being in love, and of being in a healthy relationship, in so few words and so little footage. Most love stories also rely on drama, but a healthy love doesn't have any. So how could I keep the audience watching?"],
          tags: ["Writing", "Filmmaking"],
          cover: "img/photo/lovefilm/lovethumbnail.jpg",
          embed: "https://www.youtube.com/embed/gOcPYc3z20g?si=N-dwdQYKtW4LMrqP",
          embedRatio: "16 / 9",
          textFirst: true,
        },
        {
          title: "NYFW People's Runway 2026",
          year: "2026",
          description: "Behind-the-scenes shots for Quine Li.",
          body: ["For NYFW, I had the privilege of working with Kuai Li, the designer behind Quine Li, a Brooklyn-based brand known for its sculptural womenswear that has dressed the likes of Kylie Jenner, Megan Thee Stallion and Michelle Yeoh. Quine Li was one of five emerging Brooklyn designers featured in KidSuper's People's Runway at Brooklyn Borough Hall. While volunteering to dress models backstage, I brought my camera along to capture these shots."],
          tags: ["Fashion", "Backstage"],
          cover: "img/photo/nyfw26/DSC03336 copy.jpg",
          images: [
            "img/photo/nyfw26/DSC03336 copy.jpg",
            ["img/photo/nyfw26/DSC03309 copy.jpg", "img/photo/nyfw26/DSC03324 copy.jpg", "img/photo/nyfw26/DSC03365-2 copy.jpg"],
          ],
        },
        {
          title: "Africa 2026",
          year: "2026",
          description: "Flicks from a trip to South Africa, Rwanda and Kenya.",
          body: ["It's always a treat to document wildlife. Animals are unpredictable, so getting a photo I'm happy with is a real dopamine hit."],
          tags: ["Wildlife", "Travel"],
          cover: "img/photo/africa2026/DSC02623 copy.jpg",
          images: [
            "img/photo/africa2026/DSC02027 copy.jpg",
            "img/photo/africa2026/DSC02623 copy.jpg",
            ["img/photo/africa2026/DSC02511 copy.jpg", "img/photo/africa2026/DSC02528 copy.jpg"],
            ["img/photo/africa2026/DSC02207 copy.jpg", "img/photo/africa2026/DSC02400 copy.jpg"],
            ["img/photo/africa2026/DSC02653 copy.jpg", "img/photo/africa2026/DSC02176 copy.jpg"],
          ],
        },
        {
          title: "Thread Magazine SS23",
          year: "Spring 2023",
          description: "Photos for Thread, Cornell University's premier fashion magazine.",
          body: ["The theme of the SS23 issue was \"Chosen Families.\" These photos were for the \"Under the House\" spread, which focused on the repression of identity that queer people experience without a supportive family, and on the importance of finding a chosen family. I also co-directed this spread, bringing the vision of the editorial writers together with the work of the photographers, makeup artist and set designers."],
          tags: ["Fashion", "Editorial"],
          cover: "img/photo/thread/IMG_7120 copy.jpg",
          images: [
            "img/photo/thread/IMG_7120 copy.jpg",
            ["img/photo/thread/IMG_6984 copy.jpg", "img/photo/thread/IMG_7192 copy.jpg"],
            "img/photo/thread/brainstorm.jpg",
          ],
        },
        {
          title: "Serengeti",
          year: "July 2022",
          description: "Intimate portraits of wild animals, on 35mm film.",
          body: ["I wanted to challenge myself by shooting only with my 35mm analog camera, which has no zoom lens. Wildlife photography is usually approached with gigantic zoom lenses, but I was curious to see what I could create without one. The result is a series of intimate portraits of wild animals. Instead of the threatening creatures we're so often warned about, they come across as gentle."],
          tags: ["35mm", "Wildlife"],
          cover: "img/photo/tanzania/000022520025.jpg",
          images: [["img/photo/tanzania/000022520012.jpg", "img/photo/tanzania/000022520009.jpg", "img/photo/tanzania/000022520011.jpg"],
            "img/photo/tanzania/000022520006.jpg",
          ],
        },
        {
          title: "Borneo",
          year: "June 2022",
          description: "Critically endangered orangutans in Borneo, on 35mm film.",
          body: ["On a personal trip to Tanjung Puting, Borneo, I had the privilege of observing these gentle giants."],
          tags: ["35mm", "Wildlife"],
          cover: "img/photo/borneo/000007130016.jpg",
          images: [
            "img/photo/borneo/000007130016.jpg",
            ["img/photo/borneo/8jRZE.jpg", "img/photo/borneo/M85zP.jpg", "img/photo/borneo/g9n4p.jpg"],
            ["img/photo/borneo/000007130004.jpg", "img/photo/borneo/000007130023.JPG"],
          ],
        },
        {
          title: "Legian Boardriders",
          year: "May 2022",
          description: "A surf competition, captured on 35mm film.",
          body: ["While learning to surf in Bali, I had the opportunity to document a local surf competition."],
          tags: ["35mm", "Sports"],
          cover: "img/photo/legian/000013790028.JPG",
          images: [
            ["img/photo/legian/000013790024 2.JPG", "img/photo/legian/000013790019.jpg"],
            "img/photo/legian/000013790022.JPG",
            "img/photo/legian/000013790027.JPG",
            "img/photo/legian/000013790028.JPG",
            "img/photo/legian/000013790031.JPG",
            ["img/photo/legian/000013790033.jpg", "img/photo/legian/0000050369.jpg"],
          ],
        },
        {
          title: "Photo Diary",
          year: "Ongoing",
          description: "Moments from my personal life.",
          tags: ["Digital", "35mm"],
          cover: "img/photo/film-diary/DSCN0382 copy.jpg",
          body: [
            "These are photos I've taken over the years that I really like but that don't belong to any specific project. Sometimes photography comes with a goal, and other times it's just about capturing what I find interesting.",
          ],
          images: [
            ["img/photo/film-diary/DSC03213 copy.jpg", "img/photo/film-diary/DSC01991 copy.jpg", "img/photo/film-diary/DSC01989 copy.jpg"],
            ["img/photo/film-diary/DSC00825 copy.jpg", "img/photo/film-diary/DSCN0382 copy.jpg"],
            ["img/photo/film-diary/IMG_4350 copy.JPG", "img/photo/film-diary/IMG_4355 copy.JPG", "img/photo/film-diary/IMG_4362 copy.JPG"],
            ["img/photo/film-diary/IMG_4364 copy.JPG", "img/photo/film-diary/IMG_4370 copy.JPG", "img/photo/film-diary/IMG_4371 copy.JPG"],
            ["img/photo/film-diary/IMG_3895 copy.jpg", "img/photo/film-diary/0000050386.jpg"],
          ],
        },
      ],
    },
    {
      id: "bioengineering",
      color: "#1f9fae",
      title: "Bioengineering",
      short: "Bioengineering",
      projects: [
        {
          title: "Sweat-Responsive T-Shirt",
          year: "Spring 2026",
          description: "A shirt that opens vents when it detects the wearer's sweat, inspired by butterfly wings.",
          body: [
            "As our final project for a graduate-level biomimetics class at Cornell University, my group and I prototyped a sweat-responsive shirt. It was our response to a problem we faced every day as students in Ithaca, where the weather is famously unpredictable.",
            "The project was inspired by butterflies, which use the scales on their wings to help regulate their body temperature. Without my background in bioengineering and a class I'd taken in fluid dynamics, I wouldn't have been able to fully understand the importance of the butterfly scales and how they work.",
            "We 3D-printed a moisture-responsive material directly onto fabric. When it gets wet, it curls, pulling open an auxetic pattern that serves as vents. The auxetic pattern was modeled after butterfly scales, so the shirt breathes when the wearer starts to sweat.",
            "My role was to experiment with printing on fabric. Using Grasshopper to design the print paths, I varied the distance between each printed line, which changed how sensitive the material was to sweat. The printed fabric was then hand-sewn onto the auxetic pattern.",
          ],
          collaborators: ["Hayoung Lee", "Yi Jia Liu", "Juanita Londoño", "Catherine Qin"],
          tags: ["Biomimetics", "Wearables", "3D Printing", "Grasshopper"],
          link: "https://drive.google.com/file/d/1aiAJqA_pavVnV3bWqGqId5C339pYG9fi/view?usp=sharing",
          linkLabel: "See the final crit presentation",
          cover: "img/bioengineering/sweatresponsiveshirt/shirt1.jpg",
          images: [
            "img/bioengineering/sweatresponsiveshirt/shirt1.jpg",
          ],
        },
        {
          title: "Biofoam",
          year: "2025–2026",
          description: "Developing a cellulose foam that responds to changes in humidity, for buildings that seem to breathe.",
          body: [
            "After a period of burnout, I realized I needed to follow my own passions more. I'd always loved watching Architectural Digest videos, so I joined the MultiMeso Lab, led by Professor Tiffany Cheng. The lab focuses on designing bioinspired and biobased materials for architecture.",
            "The goal of this project is to develop a material that responds to changes in humidity. It's a bilayer made of an active layer and a restrictive layer. When the humidity rises, the active layer absorbs moisture and expands, but because it's attached to the restrictive layer, which doesn't expand, the whole bilayer curls instead. Applied to building surfaces, this could make a facade look as if it's breathing.",
            "My role was to develop the active layer, which is the biofoam. I based the formulation on a published protocol by Miranda-Valdez et al. (2023): methylcellulose, cellulose fibers and water in a 1.5 : 1.5 : 97 ratio by weight, with the methylcellulose acting as a gelling agent that holds the foam together. For the cellulose fibers, I sourced excess pulp through the Syracuse Pulp & Paper Foundation. My experiments showed that softwood was ideal due to its longer fibers and greater strength.",
            "To make the foam, I soaked and cut the pulp, dissolved the methylcellulose in warm water, then blended the two together and cast the mixture into custom 3D-printed PLA frames over a craft-foam restrictive layer. To make the foam stronger and longer-lasting in humid conditions, I sprayed it with a citric acid solution, which cross-links the cellulose fibers, before letting it air-dry for 48 hours.",
          ],
          tags: ["Biomaterials", "Bioinspired Design", "3D Printing","Architecture"],
          cover: "img/bioengineering/biofoam/biofoam5.jpg",
          images: [
            "img/bioengineering/biofoam/biofoam1.png",
            "img/bioengineering/biofoam/biofoam2.png",
            "img/bioengineering/biofoam/biofoam3.png",
            ["img/bioengineering/biofoam/biofoam4.jpg", "img/bioengineering/biofoam/biofoam5.jpg"],
          ],
        },
        {
          title: "Biodegradable Film",
          year: "2023–2024",
          description: "Developing a biodegradable film to replace the plastic lining in paper cups.",
          body: [
            "Most paper cups aren't just paper. They're lined with a thin layer of plastic, which stops them from being recycled or composted. RETRN Bio is a startup developing a biodegradable alternative: PHBV, a plastic produced by bacteria fed on spent grains, the leftover byproduct of brewing beer. This puts to use a resource that would otherwise go to waste. The company has received over $450,000 in federal grants from the National Science Foundation and the USDA to develop the technology.",
            "As a research assistant in the Textiles Nanotechnology Lab at Cornell, led by Professor Juan Hinestroza, I analyzed the thermal properties of this PHBV, with RETRN Bio as a client. Using thermogravimetric analysis (TGA), I measured how the material breaks down as it heats up, and using differential scanning calorimetry (DSC), I measured its melting and crystallization behavior.",
            "Characterizing these properties is a key step in scaling up production: they determine how the material can be processed into a thin, consistent film, and whether it can hold up to a hot drink.",
          ],
          collaborators: ["Professor Juan Hinestroza", "Abigail Reyes", "Luiz Gustavo Ribeiro"],
          tags: ["Biomaterials", "TGA", "DSC"],
          cover: "img/bioengineering/biofilm/IMG_3900.jpg",
          images: [
            "img/bioengineering/biofilm/diagram1.jpg",
            "img/bioengineering/biofilm/diagram2.jpg",
            "img/bioengineering/biofilm/dsc.jpg",
            "img/bioengineering/biofilm/tga.jpg",
          ],
        },
      ],
    },
    {
      id: "interactive",
      color: "#f4a3dc",
      title: "Interactive Installation",
      short: "Installation",
      projects: [
        {
          title: "Not So Alien",
          year: "2026",
          description: "Giving aliens to strangers to stick around New York City.",
          tags: ["Installation", "Public Intervention", "Participatory Design", "Character Design"],
          cover: "img/installation/alien/aliens.JPG",
          body: [
            "This project was born out of a desire to help New Yorkers appreciate their surroundings more. We live in the greatest city in the world, yet we walk from point A to B on autopilot. What happens if I give little aliens to strangers and ask them to stick each one somewhere meaningful?",
            "Over a prototype with my MFA cohort and two trials at Tompkins Square Park, the project evolved beyond its initial goal. The aliens definitely helped people reflect on their memories and the places that matter to them, but they didn't reach the audience I intended. I sat in the park patiently waiting for people to notice me, and the only ones who did were people who weren't on autopilot in the first place. That's something I'd consider next time.",
            "I designed each alien to have its own personality, but the eyes and smile they all share make them visually cohesive. While giving them out, I realized a flow chart explained the activity much better than I could out loud.",
            "This project taught me what it takes to get strangers to do something: a lot of patience, putting yourself in someone else's shoes, being pragmatic and keeping things simple. In a way, I set up a gift economy, where strangers chose to participate without an explicit reward. The reward is internal: a moment to reflect on life in the city.",
          ],
          images: [
            "img/installation/alien/mebench.jpg",
            ["img/installation/alien/aliens.JPG", "img/installation/alien/bench.jpg"],
            "img/installation/alien/flowchat.png",
            "img/installation/alien/presentationscreenshot.png",
          ],
        },
        {
          title: "Bryant Park Mirror Project",
          year: "2026",
          description: "What happens when you place a mirror in Bryant Park?",
          tags: ["Public Intervention", "Installation", "Prototyping", "User Research"],
          cover: "img/installation/mirror/DSC03397 copy.jpg",
          body: [
            "Bryant Park is an oxymoron: it is a relaxed, natural space tucked away in a bustling city. When looking up at the sky, you see a high density of trees and buildings. Knowing that many tourists frequent Bryant Park, we placed a mirror there to encourage mirror selfies that capture this oxymoron. More than 20 people took selfies in a span of one hour.",
            "Out of curiosity, we wondered whether there would be more interaction in Times Square. When we moved the mirror there, no one stopped. The environment a person is in significantly affects how observant they are of their surroundings. While Times Square is crowded, people are constantly moving and likely overwhelmed, which leaves them no mental space to notice the mirror. Bryant Park, on the other hand, is a more relaxed environment. We placed the mirror at a choke point where people are funneled out of the park: a high volume of people walk past, but at a more leisurely pace than in Times Square, which made them more likely to stop and use it.",
            "Back in Bryant Park, we wanted to make each interaction last longer and give it more meaning. I created a fill-in-the-blank \"I am...\" statement out of cardboard for people to complete. Unfortunately, no one used it. This might be because \"I am\" statements felt too daunting to fill in, or because the Velcro pieces on the back of the cardboard weren't obvious enough. We also added props, like a Statue of Liberty crown and the witch's hat from Wicked, and sticky notes for people to leave messages instead of just markers. We realized that markers felt permanent, so people were afraid to mess up the already well-decorated mirror.",
            "Overall, the most notable interaction was when a lady was trying to take a selfie with her dog, and a group of strangers held food behind the mirror so that the dog would look as if it were posing for the photo. It was fun to see how small changes can shape people's behavior. This project taught me the importance of intuitive design and site surveying when it comes to building an interactive experience.",
          ],
          images: [
            "img/installation/mirror/DSC03431 copy.jpg",
            "img/installation/mirror/DSC03397 copy.jpg",
            ["img/installation/mirror/DSC03408 copy.jpg", "img/installation/mirror/v1.MOV", "img/installation/mirror/v2.MOV"],
            "img/installation/mirror/DSC03418 copy.jpg",
            { src: "img/installation/mirror/IMG_0148.jpg", caption: "The fill-in-the-blank \"I am...\" statement" },
            ["img/installation/mirror/IMG_0150.jpg", "img/installation/mirror/IMG_0149.jpg"],
          ],
          collaborators: ["Caroline Li", "Chiara Yang"],
        },
      ],
    },
    {
      id: "sidequests",
      color: "#2ec4d6",
      title: "Sidequests",
      short: "Sidequests",
      projects: [
        {
          title: "Wood Stool",
          year: "2026",
          description: "A stool made out of maple and walnut.",
          tags: ["Woodworking", "Joinery", "Furniture"],
          cover: "img/sidequests/stool/DSC03599 copy.jpg",
          body: [
            "I wanted to take advantage of the Parsons wood shop and try woodworking for the first time ever. Since I was just starting out, I replicated a stool by Hess Woodwork that I found online. This let me focus on learning the tools and techniques of woodworking.",
            "Every piece started as a maple or walnut plank. Before I could cut anything, I had to mill each plank so it was flat, with every edge at a clean 90 degrees. Otherwise, nothing would line up later. Then, I cut the planks into smaller pieces on the miter saw and table saw, and glued and clamped them together to build the three main parts of the stool: the two legs and the top.",
            "To put it all together, I relied on joinery. The two legs fit into gaps I left in the top, and a stretcher between the legs keeps them stable. I cut slots and wedges on the band saw, then hammered the wedges into the slots to lock every joint in place. To finish, I sanded the whole stool smooth with an orbital sander and coated it in Danish oil, which brings out the natural color of the wood.",
            "Overall, I am really happy with how my first woodworking project turned out.",
          ],
          images: [
            // the finished stool
            ["img/sidequests/stool/DSC03599 copy.jpg", "img/sidequests/stool/DSC03600 copy.jpg", "img/sidequests/stool/DSC03602 copy.jpg"],
            // process
            "img/sidequests/stool/vid.MP4",
            { src: "img/sidequests/stool/IMG_1576.jpg", caption: "The two legs and the top" },
            ["img/sidequests/stool/IMG_1678.jpg", "img/sidequests/stool/p.jpeg", "img/sidequests/stool/IMG_1749.jpg"],
          ],
        },
        {
          title: "Chiffon Poncho",
          year: "2026",
          description: "A flowy top to throw over a simple outfit and elevate it.",
          tags: ["Sewing", "Patternmaking", "Fashion Design"],
          cover: "img/sidequests/poncho/DSC03562 copy.jpg",
          body: [
            "I like to dress pretty simply and let one statement piece elevate the look, instead of going loud with the whole outfit. My wardrobe was missing something elevated, but still easy and casual. I'd often find myself trying to throw an outfit together before going out to dinner and getting stuck, so I wanted to make a top I could throw over something simple.",
            "In the Garment District, I found a sheer, flowy chiffon. I made my own pattern and went through two drafts. I wanted a pleated look at the center of the chest, which I hand-sewed in place. The first draft was really a test, to figure out where to stitch the pleats and how long the top should be. Overall, I'm happy with how this piece turned out, but next time I'd work on a mannequin and pin the pleats into place.",
          ],
          images: [
            "img/sidequests/poncho/DSC03562 copy.jpg",
            ["img/sidequests/poncho/DSC03550 copy.jpg", "img/sidequests/poncho/DSC03551 copy.jpg", "img/sidequests/poncho/DSC03554 copy.jpg"],
            { src: "img/sidequests/poncho/pattern.png", caption: "My pattern" },
          ],
        },
        {
          title: "Subway Mix",
          year: "2026",
          description: "Mixing rhythmic sounds of the subway with songs I listen to.",
          tags: ["DJing", "Sound"],
          cover: "img/sidequests/subwaymix/cov.png",
          body: [
            "When I'm on the subway, the sounds around me are so repetitive and rhythmic, and I find them satisfying. As a short experiment, I wondered whether I could mix sounds of the subway into songs I listen to every day, using my DJ deck.",
            "I didn't end up making a full set, but yes, the subway mixes in surprisingly well.",
          ],
          embed: "https://youtu.be/YOUR-VIDEO-ID",
          embedRatio: "16 / 9",
          images: [
            "img/sidequests/subwaymix/IMG_0237 copy.mp4",
          ],
        },
        {
          title: "City Stamps",
          year: "2026",
          description: "Turning the textures of the city into stamps.",
          tags: ["Laser Cutting", "Photoshop", "Printmaking"],
          cover: "img/sidequests/stamp/cov.png",
          body: [
            "Walking around New York, I realized there are so many cool patterns that we take for granted.",
            "Just outside my school building, I photographed some of the metalwork. With the magic of Photoshop, I turned one of those patterns into a design I could laser-cut into a linoleum block, which became a stamp.",
          ],
          images: [
            // the metalwork outside school
            ["img/sidequests/stamp/IMG_0178.jpeg", "img/sidequests/stamp/IMG_0180.jpeg"],
            "img/sidequests/stamp/IMG_0181.jpeg",
            // design, laser cutting, the stamp
            { src: "img/sidequests/stamp/RubberStamp copy.png", caption: "The design, made in Photoshop" },
            [
              { src: "img/sidequests/stamp/lasercut.JPG", caption: "Laser cutting the linoleum" },
              "img/sidequests/stamp/IMG_0275.JPEG",
            ],
            // prints
            "img/sidequests/stamp/Untitled 3.JPEG",
          ],
        },
        {
          title: "Sculptural Lamp",
          year: "2026",
          description: "A lamp that turns on automatically when the room is dark.",
          tags: ["Arduino", "Physical Computing", "Sculpture", "Lighting"],
          cover: "img/sidequests/lamp/DSC03474 copy.jpg",
          body: [
            "I wanted a night light that I'd never have to think about. When the room gets dark, it automatically turns on.",
            "The lampshade started as chicken wire, which I covered in ribbons and super-glued in place. The ribbons were more transparent than I had anticipated, so I lined the inside of the lampshade with muslin to soften the light. This shows off the texture of the ribbons instead of drowning it out.",
            "To automate the lamp, I wired the lamp base to a relay controlled by an Arduino. The Arduino reads a photoresistor in a voltage divider circuit, so it can tell when the room gets dark and switch the lamp on.",
          ],
          images: [
            "img/sidequests/lamp/DSC03474 copy.jpg",
            "img/sidequests/lamp/LampshadeFinal copy.mp4",
            ["img/sidequests/lamp/DSC03461 copy.jpg", "img/sidequests/lamp/DSC03480 copy.jpg"],
            "img/sidequests/lamp/DSC03489 copy.jpg",
            [
              { src: "img/sidequests/lamp/IMG_0169.jpg", caption: "Planning" },
              { src: "img/sidequests/lamp/IMG_0168 copy.jpg", caption: "Building the shade" },
              { src: "img/sidequests/lamp/IMG_0171.jpg", caption: "The Arduino circuit" },
            ],
          ],
        },
      ],
    },
    {
      id: "coding",
      color: "#f08a3c",
      title: "Coding",
      short: "Coding",
      projects: [
        {
          title: "Painting with Basic Shapes",
          year: "2026",
          description: "Exploring different shapes in p5.js.",
          tags: ["p5.js", "OpenProcessing"],
          embed: "https://openprocessing.org/sketch/3003542/embed/?plusEmbedHash=5e91c268&userID=608381&plusEmbedTitle=true&show=sketch",
          embedRatio: "1 / 1",
          cover: "img/coding/basic-shapes.jpg",
          body: ["For this class assignment, a classmate described a memory to me, and I recreated it as a painting made entirely with code. Their memory was a sunset over a lake, so I reflected and rotated shapes across an axis to mirror the sky in the water. I used the MULTIPLY blend mode so the reflected shapes appear darker, the way a real reflection would."],
          images: [
            // { src: "img/assignment-1-process.jpg", caption: "Early sketches" },
          ],
          link: "https://oppr.org/s/8RMXFaGH",
          linkLabel: "View on OpenProcessing",
        },
        {
          title: "Random Expressions",
          year: "2026",
          description: "An interactive sketch that generates random expressions.",
          tags: ["p5.js", "OpenProcessing"],
          embed: "https://openprocessing.org/sketch/3012791/embed/?plusEmbedHash=59bb8102&userID=608381&plusEmbedTitle=true&show=sketch",
          embedRatio: "1 / 1",
          cover: "img/coding/expressions.jpg",
          body: ["Press the space bar to generate a new expression, then press H to turn on a paintbrush and give the face some hair. Use the color picker to change the colors. For this class assignment, I used random() twice: once to pick one of three mouths (a smile, a frown or a straight line), and once to tilt the eyebrows at a random angle, mirrored so they always match. Together, they create a new mood with every press. The hairbrush only paints near the edge of the face, so the hair always frames it."],
          images: [
            // { src: "img/assignment-1-process.jpg", caption: "Early sketches" },
          ],
          link: "https://oppr.org/s/LETL5o8s",
          linkLabel: "View on OpenProcessing",
        },
        {
          title: "What Time Is It Really?",
          year: "2026",
          description: "An exploration of how we perceive time.",
          tags: ["p5.js", "OpenProcessing"],
          embed: "https://openprocessing.org/sketch/3023331/embed/?plusEmbedHash=20ba8ca3&userID=608381&plusEmbedTitle=true&show=sketch",
          embedRatio: "1 / 1",
          cover: "img/coding/time.jpg",
          body: [
            "Whenever I sleep in, my whole day feels shifted, like my body clock is running a few hours behind the real one. This sketch puts that feeling on screen. You enter the time you woke up, and it compares that to an 'ideal' wake-up time of 7:30 AM. It then subtracts the difference from the current time and shows you what time it feels like.",
            "The reaction changes depending on how late you got up. If you're on time or early, calm 😌 and ✨ emojis pulse gently around the clock. Up to two hours late, 🤔 emojis drift around the screen. More than two hours late, 😬 emojis flash in and out at random. Behind all three, the background keeps cycling through colors and the clock pulses in the middle.",
            "I built it in p5.js. The background uses HSB color mode so the hue can loop continuously. The waving heading sizes each letter using a sine wave offset by its position in the line. The time math converts everything to minutes since midnight and wraps around 24 hours, so the perceived time stays correct when it crosses midnight.",
          ],
          images: [
            // { src: "img/assignment-1-process.jpg", caption: "Early sketches" },
          ],
          link: "https://oppr.org/s/17Cs1bBa",
          linkLabel: "View on OpenProcessing",
        },
        {
          title: "Exquisite Cadaver",
          year: "2026",
          description: "A group exquisite cadaver in p5.js: each of us drew one part of the body, then we stitched them into one figure.",
          tags: ["p5.js", "OpenProcessing"],
          embed: "https://openprocessing.org/sketch/3031171/embed/?plusEmbedHash=a2567d34&userID=608381&plusEmbedTitle=true&show=sketch",
          embedRatio: "1 / 1",
          cover: "img/coding/cadaver.jpg",
          collaborators: [
            { name: "Anirudh Yanambaka", role: "Torso" },
            { name: "Ferril Parambil", role: "Legs" },
          ],
          body: [
            "An exquisite corpse in p5.js, made with Anirudh Yanambaka and Ferril Parambil. Each of us drew one part of the body separately: I made the head, Anirudh made the torso and Ferril made the legs. We then stacked them into a single 400 × 600 canvas. Each part is clipped to its own band of the canvas, and the bands overlap slightly so the body joins up at the neck and waist.",
            "Head (Kyra): a drawing that builds itself up out of dots. Every frame, the sketch samples random pixels from the original image and draws a dot wherever the image is dark, in whatever color you choose with the color picker. The dots never get erased, so the face slowly fills in, and switching colors partway through layers new colors over the old ones.",
            "Torso (Anirudh Yanambaka): a bear-cyborg, with fur and claws on one half and armor plating and a glowing chest reactor on the other. Its arm cannon follows your mouse, and clicking fires a laser that stretches out to the cursor, flashes and fades.",
            "Legs (Ferril Parambil): Yelena, a ballerina in a ball and chain, dancing to The Nutcracker. On her own she pirouettes, with her skirt spinning and her raised leg circling the standing one. Press and hold in the bottom third of the canvas and she bends into a plié; let go and she jumps. The chain is simulated with physics, so it swings, drags and settles on the floor as she moves.",
          ],
          images: [
            // { src: "img/assignment-1-process.jpg", caption: "Early sketches" },
          ],
          link: "https://oppr.org/s/WYuAKYfW",
          linkLabel: "View on OpenProcessing",
        },
        {
          title: "LED Board for Mirror Selfie",
          year: "2026",
          description: "A glowing LED sign that only reads the right way in a mirror.",
          tags: ["p5.js", "OpenProcessing"],
          embed: "https://openprocessing.org/sketch/3032826/embed/?plusEmbedHash=fc3a4f0c&userID=608381&plusEmbedTitle=true&show=sketch",
          embedRatio: "1 / 1",
          cover: "img/coding/mirrorselfie.jpg",
          body: [
            "Type in the box and the sign updates live. Words wrap at ten characters per line, words that are too long get split, and the dots shrink to fit so longer messages always stay on the canvas.",
            "When I take a mirror selfie, any text in the shot comes out backwards: shirts, signs, the back of my phone case. This sketch turns that into the whole point. It's a yellow LED sign that writes out whatever you type, but mirrored, so it reads correctly only when you hold it up to a mirror or see it in a mirror selfie.",
            "Each letter is a 5 × 7 grid of 'bulbs', hand-coded as rows of 1s and 0s that say which lights turn on. Every bulb position is flipped horizontally across the canvas, which reverses the whole message, letters included. Lit bulbs are drawn as three stacked circles of increasing brightness to fake a soft glow, and the unlit ones stay dimly visible like a real sign.",
            ],
          images: [
            // { src: "img/assignment-1-process.jpg", caption: "Early sketches" },
          ],
          link: "https://oppr.org/s/K91Ep4aX",
          linkLabel: "View on OpenProcessing",
        },
        {
          title: "How Much Do I Walk?",
          year: "2026",
          description: "A week of my life in step counts, as an interactive fall calendar.",
          tags: ["p5.js", "OpenProcessing", "Data Visualization"],
          embed: "https://openprocessing.org/sketch/3042951/embed/?plusEmbedHash=848d8998&userID=608381&plusEmbedTitle=true&show=sketch",
          embedRatio: "1 / 1",
          cover: "img/coding/walk.jpg",
          body: [
            "A data diary of one week in October, from Friday the 16th to Thursday the 22nd. I tracked my steps every day and wrote a short note about what I did. This sketch turns that into a small calendar you can click through.",
            "Each day is a circle in the October grid. Hover over a date and it lights up gold; click it to see how many steps I walked that day, along with a note explaining the number. Some days were 14,000 steps of bead hunting and shoe sales; others were 3,500 steps of working at home (again).",
            "Built in p5.js with an autumn palette of burnt orange, terracotta, harvest gold and chocolate brown. The steps, dates and notes are stored in matching arrays, and each date's position on the grid is worked out from its day of the month.",
          ],
          images: [
            // { src: "img/assignment-1-process.jpg", caption: "Early sketches" },
          ],
          link: "https://oppr.org/s/7NzXTrqO",
          linkLabel: "View on OpenProcessing",
        },
      ],
    },
  ],
};

/* =========================================================
   2. THE TRAIN: you shouldn't need to edit below here
   ========================================================= */
(function () {
  "use strict";

  const P = PORTFOLIO;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ABOUT = {
    id: "about",
    color: P.about.color,
    title: "About Me",
    short: "About Me",
  };
  const SECTIONS = [ABOUT, ...P.lines];

  // Every project gets an id for its own address, e.g. #/coding/assignment-1
  const slugify = (t) => String(t).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  P.lines.forEach((line) => {
    const used = new Set();
    line.projects.forEach((p, n) => {
      let id = slugify(p.id || p.title) || `project-${n + 1}`;
      while (used.has(id)) id += "-2";
      used.add(id);
      p._id = id;
    });
  });
  const imgSrc = (img) => (Array.isArray(img) ? imgSrc(img[0]) : typeof img === "string" ? img : img && img.src) || "";

  const BY_ID = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));
  const LINE_COLORS = P.lines.map((l) => l.color);


  // DOM
  const viewport = $("#track-viewport");
  const train = $("#train");
  const interior = $("#interior");
  const scene = $("#interior-scene");
  const iBody = $("#interior-body");
  const closeBtn = $("#close-interior");
  const tickerEl = $("#ticker");
  const srAnnouncer = $("#sr-announcer");

  // "*word*" -> <em>word</em>, after escaping
  const starItalics = (t) => esc(t).replace(/\*(.+?)\*/g, "<em>$1</em>");

  /* ---------- Templates ---------- */
  let svgCount = 0;
  // crop: "full" for the About portrait, "window" for a head-and-shoulders crop in the cab window
  // The conductor drawn as pixel art: the silhouette is traced onto a coarse grid, then each row is lit
  // pink on the front edge and teal on the back edge, like the backlit version
  const pixelCache = {};
  function pixelFigure(figure) {
    if (pixelCache[figure]) return pixelCache[figure];
    const ds = [...figure.matchAll(/d="([^"]+)"/g)].map((m) => m[1]);
    const CELL = 4, X0 = 40, Y0 = 16, GW = 40, GH = 52;     // 40 pixels wide, in the drawing's own units
    const cv = document.createElement("canvas");
    cv.width = GW; cv.height = GH;
    const g = cv.getContext("2d");
    g.scale(1 / CELL, 1 / CELL); g.translate(-X0, -Y0);
    ds.forEach((d) => g.fill(new Path2D(d)));
    const px = g.getImageData(0, 0, GW, GH).data;
    const on = (i, j) => i >= 0 && j >= 0 && i < GW && j < GH && px[(j * GW + i) * 4 + 3] > 110;
    let out = "";
    for (let j = 0; j < GH; j++) {
      let f0 = -1, last = -1;
      for (let i = 0; i < GW; i++) if (on(i, j)) { if (f0 < 0) f0 = i; last = i; }
      if (f0 < 0) continue;
      let runCol = null, runStart = 0;
      const flush = (end) => { if (runCol) out += `<rect x="${X0 + runStart * CELL}" y="${Y0 + j * CELL}" width="${(end - runStart) * CELL}" height="${CELL}" fill="${runCol}"/>`; };
      for (let i = 0; i <= GW; i++) {
        let col = null;
        if (i < GW && on(i, j)) {
          col = "#120a14";
          if (i === f0 || (!on(i, j - 1) && i < GW * .6)) col = "#f4a3dc";
          else if (i === f0 + 1) col = "#7a4a73";
          else if (i === last || (!on(i + 1, j) && i > GW * .5)) col = "#2ec4d6";
          else if (i === last - 1 || (!on(i + 2, j) && i > GW * .5)) col = "#1f5e68";
        }
        if (col !== runCol) { flush(i); runCol = col; runStart = i; }
      }
    }
    return (pixelCache[figure] = `<g shape-rendering="crispEdges">${out}</g>`);
  }

  function conductorArt(crop = "full") {
    const c = P.conductor;
    const label = `Portrait of ${P.name} as the train conductor`;
    if (c.image) return `<img src="${esc(c.image)}" alt="${esc(label)}">`;

    const id = `rim${++svgCount}`;
    // Side-profile silhouette facing left (the way the train is heading)
    const style = c.hairStyle === "long" || c.hairStyle === "short" ? c.hairStyle : "ponytail";
    const body = `
      <path d="M 94 222 C 94 212 96 204 95 196 C 94 188 88 183 86 175 C 84 166 88 158 94 153 C 100 149 106 147 107 140
               C 107 133 105 127 104 121 C 100 117 92 114 85 112 C 80 110 77 106 77 101
               C 75 100 74 98 76 97 C 74 95 74 93 77 91 C 73 90 70 87 70 84
               C 71 80 76 74 78 70 C 77 66 78 60 82 54 C 88 38 100 30 114 30
               C 132 30 148 40 154 56 C 158 70 154 84 146 96 C 141 104 139 112 140 121
               C 142 132 148 141 153 147 C 157 155 157 172 155 186 C 153 200 152 212 154 222 Z"/>`;
    const hair = {
      ponytail: `<path d="M 148 54 C 158 47 169 51 171 61 C 185 79 189 106 185 132 C 182 156 187 176 181 199
                          C 179 208 173 216 168 220 C 166 210 164 203 162 194 C 158 174 162 154 160 134
                          C 158 114 162 92 156 74 C 154 66 151 60 148 54 Z"/>`,
      long: `<path d="M 114 30 C 140 29 160 46 160 72 C 162 110 156 150 164 198 C 154 206 142 202 136 192
                      C 136 162 132 136 134 116 C 142 100 154 84 150 64 C 146 48 132 36 114 30 Z"/>`,
      short: "",
    }[style];
    const cap = c.cap === false ? "" : `
      <path d="M 80 55 L 86 31 Q 116 21 151 32 L 150 54 Z"/>
      <path d="M 84 53 Q 67 53 57 60 Q 72 63 89 57 Z"/>`;
    const figure = `${hair}${body}${cap}`;
    return `
    <svg viewBox="${crop === "window" ? "20 10 180 178" : "20 6 180 170"}" role="img" aria-label="${esc(label)}" preserveAspectRatio="${crop === "window" ? "xMidYMax meet" : "xMidYMax slice"}">
      <defs>
        <linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${crop === "window" ? 134 : 132}" y2="${crop === "window" ? 192 : 172}">
          <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/>
        </linearGradient>
        <mask id="${id}m" maskUnits="userSpaceOnUse" x="-50" y="-50" width="300" height="320"><rect x="-50" y="-50" width="300" height="320" fill="url(#${id}f)"/></mask>
        <linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#f4a3dc" stop-opacity=".95"/>
          <stop offset=".45" stop-color="#f4a3dc" stop-opacity="0"/>
          <stop offset=".6" stop-color="#2ec4d6" stop-opacity="0"/>
          <stop offset="1" stop-color="#2ec4d6" stop-opacity=".9"/>
        </linearGradient>
      </defs>
      <g mask="url(#${id}m)"><g class="c-breathe">
        ${pixelFigure(figure)}
        ${c.glasses ? `<path class="c-lens" d="M 76 70 L 90 70 L 106 68"/>` : ""}
      </g></g>
    </svg>`;
  }

  // The roof: a flat top with rounded shoulders, built from thin angled strips (CSS can't bend a surface)
  const DEPTH = 17;   // car depth, in em (keep in step with .end in style.css)
  const ROUND = 3.6;  // radius of the roof's rounded shoulders, in em (keep in step with .end in style.css)
  const ROOF_HTML = (() => {
    const pts = [];
    const N = 9;
    for (let k = 0; k <= N; k++) {               // near shoulder, rising from the side
      const t = (k / N) * Math.PI / 2;
      pts.push([-ROUND * Math.sin(t), -ROUND + ROUND * Math.cos(t)]);
    }
    for (let k = 0; k <= N; k++) {               // far shoulder, back down
      const t = Math.PI / 2 + (k / N) * Math.PI / 2;
      pts.push([-ROUND * Math.sin(t), -(DEPTH - ROUND) + ROUND * Math.cos(t)]);
    }
    let html = "";
    for (let i = 0; i < pts.length - 1; i++) {
      const [y0, z0] = pts[i];
      const [y1, z1] = pts[i + 1];
      const dy = y1 - y0, dz = z1 - z0;
      const len = Math.hypot(dy, dz);
      if (len < 0.01) continue;
      const ang = (Math.atan2(dz, dy) * 180) / Math.PI;
      const up = Math.min(1, Math.abs(dz) / len);        // 1 = facing straight up
      const light = (0.52 + 0.3 * Math.pow(up, 0.8)).toFixed(3);
      html += `<span class="roof-s" style="height:${(len + 0.05).toFixed(3)}em;--l:${light};transform:translate3d(0,${y0.toFixed(3)}em,${z0.toFixed(3)}em) rotateX(${ang.toFixed(2)}deg)"></span>`;
    }
    return html;
  })();

  // Subway-seat cards: a flat, front-on molded seat (the back with the text, a crease, then the seat
  // with the photo). Seats sit side by side on one beige bench, like a real NYC subway car.
  const seatHTML = (body, inner) =>
    `<div class="seat-back">${body}</div><span class="seat-crease" aria-hidden="true"></span><div class="seat-pan">${inner}</div>`;

  // Round only the outer corners of each bench: mark the first and last seat in every row
  function markBenchEnds() {
    document.querySelectorAll(".ad-grid.seats").forEach(g => {
      const seats = [...g.children];
      seats.forEach((el, i) => {
        const prev = seats[i - 1], next = seats[i + 1];
        el.classList.toggle("bench-start", !prev || prev.offsetTop !== el.offsetTop);
        el.classList.toggle("bench-end", !next || next.offsetTop !== el.offsetTop);
      });
    });
  }
  const benchWatch = new ResizeObserver(markBenchEnds);   // re-mark once the grid is laid out, and whenever it reflows
  window.addEventListener("resize", markBenchEnds);

  const doorHTML = () => `<span class="door"><span class="leaf l"></span><span class="leaf r"></span></span>`;

  function carHTML(s, i) {
    const isCab = s.id === "about";
    const row = isCab
      ? `<span class="cab-window">${conductorArt("window")}</span>${doorHTML()}<span class="win"></span>${doorHTML()}<span class="win"></span>${doorHTML()}<span class="win"></span>`
      : `<span class="win"></span>${doorHTML()}<span class="win"></span>${doorHTML()}<span class="win"></span>${doorHTML()}<span class="win"></span>`;
    const label = isCab
      ? `About me: meet the conductor, ${P.name}`
      : `${s.title} car, ${s.projects.length} project${s.projects.length === 1 ? "" : "s"}`;

    return `
      <div class="car-slot" role="listitem" data-id="${esc(s.id)}">
        <button type="button" class="car${isCab ? " car--cab" : ""}" data-open="${esc(s.id)}"
                style="--line:${esc(s.color)}" aria-label="${esc(label)}">
          <span class="roof" aria-hidden="true">${ROOF_HTML}</span>
          <span class="face end${isCab ? " end--cab" : ""}">${isCab
            ? `<span class="cab-face">
                 <span class="cab-sign" aria-hidden="true">${esc(P.about.letter || P.name.charAt(0))}</span>
                 <span class="side-window"></span>
                 <span class="cab-door"><span class="door-frame"></span></span>
                 <span class="windshield"></span>
                 <span class="lamp red l"></span><span class="lamp white l"></span>
                 <span class="lamp white r"></span><span class="lamp red r"></span>
               </span>`
            : `<span class="end-door"></span>`}</span>
          <span class="led-sign">${esc(s.short || s.title)}</span>
          <span class="stripe"></span>
          <span class="car-row">${row}</span>
          <span class="bogies"><i></i><i></i></span>
        </button>
        ${isCab ? `<span class="speech" aria-hidden="true">${esc(P.conductor.greeting)}</span>` : ""}
      </div>`;
  }

  function adCard(p, s, n) {
    const cover = p.cover || p.image || imgSrc((p.images || [])[0]);
    let media;
    if (cover) {
      media = `<img src="${esc(cover)}" alt="" loading="lazy">`;
    } else {
      media = `<div class="ad-ph" aria-hidden="true"></div>`;
    }
    const imgCount = (p.images || []).length;
    const isVideo = /youtube\.com|youtu\.be|vimeo\.com/i.test(p.embed || "");
    const badge = (p.embed || p.sketch)
      ? `<span class="ad-badge"><span class="live-dot"></span>${isVideo ? "Film" : "Live sketch"}</span>`
      : imgCount > 1 ? `<span class="ad-badge">${imgCount} images</span>` : "";
    const tags = p.tags && p.tags.length ? `<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
    const body = `
        <div class="ad-body">
          <p class="ad-meta">${esc([p.year, s.title].filter(Boolean).join(" · "))}</p>
          <h3><button type="button" class="ad-open" data-project="${esc(s.id)}/${esc(p._id)}">${esc(p.title)}</button></h3>
          <p class="ad-desc">${esc(p.description)}</p>
          ${tags}
          <span class="ad-more" aria-hidden="true">Open project <span>&rarr;</span></span>
        </div>`;
    return `
      ${P.seats
        ? `<div class="seat-wrap"><article class="ad-card">${seatHTML(body, `<div class="ad-media">${media}${badge}</div>`)}</article></div>`
        : `<article class="ad-card"><div class="ad-media">${media}${badge}</div>${body}</article>`}`;
  }

  // Any YouTube link (watch, youtu.be, shorts, or an embed link) becomes the embeddable version,
  // because YouTube refuses to show its normal pages inside another website
  function embedURL(url) {
    const m = String(url).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
    if (!m) return url;
    const t = String(url).match(/[?&](?:t|start)=(\d+)/);
    return `https://www.youtube.com/embed/${m[1]}?rel=0${t ? `&start=${t[1]}` : ""}`;
  }

  // The project window's contents
  function projectContent(p) {
    const parts = [];

    // the video/sketch (or cover photo) at the top of the window
    let media = "";
    if (p.embed) {
      media = `<div class="pp-embed" style="aspect-ratio:${esc(p.embedRatio || "16 / 10")}">
        <iframe src="${esc(embedURL(p.embed))}" title="${esc(p.title)}" allow="fullscreen; autoplay; camera; microphone; accelerometer; gyroscope; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>`;
    } else if ((p.cover || p.image) && !(p.images || []).length) {
      media = `<figure class="pp-fig"><img src="${esc(p.cover || p.image)}" alt="${esc(p.imageAlt || p.title)}"></figure>`;
    }
    if (!p.textFirst) parts.push(media);   // textFirst: true puts the writing above the video
    const body = Array.isArray(p.body) ? p.body : p.body ? [p.body] : [p.description];
    parts.push(`<div class="pp-text">${body.filter(Boolean).map((t) => `<p>${starItalics(t)}</p>`).join("")}</div>`);
    if (p.tags && p.tags.length) parts.push(`<ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`);
    // Collaborators: "Name", or { name, role, link }
    if (p.collaborators && p.collaborators.length) {
      const person = (c) => {
        const o = typeof c === "string" ? { name: c } : c;
        const name = o.link
          ? `<a href="${esc(o.link)}" target="_blank" rel="noopener">${esc(o.name)}</a>`
          : esc(o.name);
        return `<li><span class="collab-name">${name}</span>${o.role ? `<span class="collab-role">${esc(o.role)}</span>` : ""}</li>`;
      };
      parts.push(`<div class="pp-collab"><h4 class="service-h">Collaborators</h4><ul class="collab">${p.collaborators.map(person).join("")}</ul></div>`);
    }
    if (p.textFirst) parts.push(media);
    const figure = (img) => {
      const o = typeof img === "string" ? { src: img } : img;
      if (!o || !o.src) return "";
      // videos (.mp4, .mov, .webm) play right in the window, looping and muted like a GIF, with controls
      const media = /\.(mp4|mov|m4v|webm)$/i.test(o.src)
        ? `<video src="${esc(o.src)}" controls muted loop playsinline preload="metadata" aria-label="${esc(o.alt || o.caption || p.title)}"
             onloadedmetadata="this.parentNode.style.setProperty('--r', this.videoWidth / this.videoHeight)"></video>`
        : `<img src="${esc(o.src)}" alt="${esc(o.alt || o.caption || p.title)}" loading="lazy" onload="this.parentNode.style.setProperty('--r', this.naturalWidth / this.naturalHeight)">`;
      return `<figure class="pp-fig">
        ${media}
        ${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}
      </figure>`;
    };
    const photos = (p.images || []).map((img) =>
      // a list inside the list = one row of photos side by side
      Array.isArray(img) ? `<div class="pp-row">${img.map(figure).join("")}</div>` : figure(img)
    ).join("");
    if (photos) {
      // "Skip to photos": floats at the bottom center of the window while the photos are out of sight below
      // the writing (script.js decides whether it's needed and hides it once the photos come into view)
      parts.push(`<div class="skip-float" hidden><button type="button" class="skip-photos" data-skip-photos>Skip to photos <span aria-hidden="true">&darr;</span></button></div>`);
      parts.push(`<div class="pp-photos" id="pp-photos" tabindex="-1">${photos}</div>`);
    }
    return parts.join("");
  }

  function lineContent(s) {
    const n = s.projects.length;
    return `
      <p class="section-kicker">${n} project${n === 1 ? "" : "s"} on board</p>
      <div class="ad-grid${P.seats ? " seats" : ""}">${s.projects.map((p, n) => adCard(p, s, n)).join("")}</div>`;
  }

  function aboutContent() {
    const a = P.about;
    const color = (i) => LINE_COLORS[i % LINE_COLORS.length] || "#808183";
    return `
      <div class="about-layout">
        <figure class="about-portrait">
                    <div class="portrait-window">${P.conductor.photo ? `<img src="${esc(P.conductor.photo)}" alt="Portrait of ${esc(P.name)}">` : conductorArt()}</div>
          <figcaption>
            <span class="plate-label">Conductor</span>
            <strong>${esc(P.name)}</strong>
            <span class="plate-role">${esc(P.role)}</span>
          </figcaption>
        </figure>
        <div class="about-text">
          <h3 class="about-hello">${starItalics(a.heading)}</h3>
          ${a.bio.map((t) => `<p>${esc(t)}</p>`).join("")}

          <h4 class="service-h">Quick facts</h4>
          <dl class="facts">
            ${a.facts.map((f, i) => `<div style="--c:${color(i)}"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}
          </dl>

          <h4 class="service-h">Skills</h4>
          <ul class="skills">
            ${a.skills.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>

          <h4 class="service-h">Get in touch</h4>
          <div class="exits">
            ${a.links.map((l) => {
              const external = /^https?:/i.test(l.href);
              return `<a class="exit-sign" href="${esc(l.href)}"${external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)} <span aria-hidden="true">&#8599;</span></a>`;
            }).join("")}
          </div>
        </div>
      </div>`;
  }

  function walkNav(s) {
    const i = SECTIONS.indexOf(s);
    const prev = SECTIONS[i - 1];
    const next = SECTIONS[i + 1];
    const btn = (t, dir) =>
      `<button type="button" class="walk-btn" data-walk="${esc(t.id)}">
         ${dir < 0 ? '<span aria-hidden="true">&larr;</span>' : ""}
         <span class="dot" style="--c:${esc(t.color)}"></span><span class="walk-label">${esc(t.short || t.title)}</span>
         ${dir > 0 ? '<span aria-hidden="true">&rarr;</span>' : ""}
       </button>`;
    return `${prev ? btn(prev, -1) : "<span></span>"}${next ? btn(next, 1) : "<span></span>"}`;
  }

  /* ---------- Initial render ---------- */
  document.title = `${P.name}: ${P.role}`;
  $("#hero-title").textContent = P.name;
  $("#hero-sub").textContent = P.role;
  const contact = P.about.links.find((l) => /^mailto:/i.test(l.href)) || P.about.links[0];
  if (contact) $("#contact-link").href = contact.href;
  train.innerHTML = SECTIONS.map(carHTML).join("") + `<div class="train-bed" aria-hidden="true"></div>`;
  $("#car-total").textContent = String(SECTIONS.length).padStart(2, "0");
  $("#progress-track").innerHTML = SECTIONS.map(
    (s) => `<button type="button" data-goto="${esc(s.id)}" style="--c:${esc(s.color)}" aria-label="Go to the ${esc(s.title)} car"></button>`
  ).join("");

  const slots = $$(".car-slot", train);
  const bed = $(".train-bed", train);
  const carEl = (id) => $(`.car-slot[data-id="${CSS.escape(id)}"] .car`, train);

  /* ---------- PA ticker ---------- */
  const IDLE = [
    `Welcome aboard the ${P.name} portfolio line.`,
    "Tap any car to step inside.",
    "Your conductor is in the first car. Say hi!",
    window.matchMedia("(pointer: coarse)").matches                        // phones and tablets get a touch hint
      ? "Swipe along the train to walk the platform."
      : "Use the arrows or your arrow keys to walk the platform.",
    "Please stand clear of the closing doors.",
  ];
  let typeTimer = null;
  let lastAnnounce = 0;
  let idleIndex = 0;

  function announce(text) {
    lastAnnounce = Date.now();
    srAnnouncer.textContent = text;
    clearInterval(typeTimer);
    const ticker = tickerEl.parentElement;
    ticker.classList.remove("scrolling");
    if (reduceMotion) { tickerEl.textContent = text; return; }
    // phones: the whole announcement scrolls across one line instead of typing out
    if (window.matchMedia("(max-width: 640px)").matches) {
      tickerEl.textContent = text;
      ticker.style.setProperty("--dur", `${Math.max(7, text.length * 0.2).toFixed(1)}s`);
      void ticker.offsetWidth;   // restart the scroll for each new announcement
      ticker.classList.add("scrolling");
      return;
    }
    let i = 0;
    tickerEl.textContent = "";
    typeTimer = setInterval(() => {
      tickerEl.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(typeTimer);
    }, 28);
  }
  setInterval(() => {
    if (!currentId && Date.now() - lastAnnounce > 7000) {
      idleIndex = (idleIndex + 1) % IDLE.length;
      announce(IDLE[idleIndex]);
    }
  }, 8000);

  /* ---------- Platform navigation ----------
     The train is a flat plane turned in 3D, so it runs diagonally into the screen:
     the cab is closest to you and the other cars recede into the distance.
     `pos` is the point along the train (in px) shown at the centre of the screen;
     scrolling, dragging and the arrow buttons move the train along its own track. */
  let currentCar = SECTIONS[0].id;
  let pos = 0;
  const angle = () => (window.innerWidth < 640 ? 28 : 40); // degrees the train is turned
  const centers = () => slots.map((s) => s.offsetLeft + s.offsetWidth / 2);
  const carW = () => slots[0].offsetWidth;
  const minPos = () => centers()[0];
  const maxPos = () => centers()[slots.length - 1];
  const clampPos = (x) => Math.max(minPos(), Math.min(maxPos(), x));

  /* Pixel wind: when the train moves, little pixel-art gusts (streaks with curls, like a weather icon)
     blow past it in the black sky above the roof and below the platform, flowing along the train's
     diagonal, opposite to the way it's going. Every gust is randomly made. Invisible markers on the
     train's roof and platform edge tell the wind where the train is on screen, so it never covers it. */
  const windMarks = (() => {
    const mk = (y, z) => {
      const s = document.createElement("span");
      s.className = "wind-mark";
      s.style.cssText = `top:${y};transform:translateZ(${z})`;
      train.appendChild(s);
      return s;
    };
    const top = "calc(var(--em) * -3.6)", bottom = "calc(100% + var(--em) * 1.4)";
    return {
      roofNear: [mk(top, "calc(var(--em) * -3.6)"), mk(top, "calc(var(--em) * -3.6)")],
      roofFar: [mk(top, "calc(var(--em) * -13.4)"), mk(top, "calc(var(--em) * -13.4)")],
      edge: [mk(bottom, "calc(var(--em) * 5)"), mk(bottom, "calc(var(--em) * 5)")],
      all() { return [...this.roofNear, ...this.roofFar, ...this.edge]; },
    };
  })();

  const wind = (() => {
    const cv = $("#wind");
    if (!cv || reduceMotion) return () => {};
    const ctx = cv.getContext("2d");
    const COLORS = ["#b6dcf5", "#cfe8f8", "#9fd0ef"];
    const CURL = [".####.", "#....#", "#.##.#", "#..#.#", "....#.", "####.."];   // joins the streak at its bottom-left
    const gusts = [];
    let W = 0, H = 0, dpr = 1, last = null, acc = 0, raf = 0, prevT = 0, tick = 0;
    const rnd = (n) => Math.floor(Math.random() * n);
    const px = () => 3;   // size of one wind pixel

    function size() {
      dpr = window.devicePixelRatio || 1;
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    new ResizeObserver(size).observe(cv);

    // Where the train is on screen right now: the line along the top of its roof, and the platform edge
    function trainLines() {
      const o = cv.getBoundingClientRect();
      const pt = (el) => { const r = el.getBoundingClientRect(); return [r.left - o.left, r.top - o.top]; };
      const line = ([a, b]) => {
        const [x1, y1] = pt(a), [x2, y2] = pt(b);
        const m = (y2 - y1) / ((x2 - x1) || 1);
        return { m, at: (x) => y1 + (x - x1) * m };
      };
      const near = line(windMarks.roofNear), far = line(windMarks.roofFar), edge = line(windMarks.edge);
      const roofAt = (x) => Math.min(near.at(x), far.at(x)) - 16;
      return { roofAt, roofM: far.m, edgeAt: (x) => edge.at(x) + 6, edgeM: edge.m };
    }

    function makeGust(dir) {
      const cells = [];
      const rows = 1 + rnd(2), maxLen = 16 + rnd(14);
      let y = 0;
      for (let r = 0; r < rows; r++) {
        const len = maxLen - rnd(12), x0 = rnd(8);
        let x = x0;
        while (x < len) {                                     // a streak, sometimes broken into dashes
          const seg = Math.min(len - x, 4 + rnd(14));
          for (let i = 0; i < seg; i++) cells.push([x + i, y]);
          x += seg + (Math.random() < .35 ? 2 + rnd(3) : 0);
        }
        const curlUp = r === 0 && Math.random() < .8, curlDown = r === rows - 1 && rows > 1 && Math.random() < .6;
        if (curlUp || curlDown) {
          CURL.forEach((line, cy) => [...line].forEach((c, cx) => {
            if (c === "#") cells.push([len + cx, curlUp ? y - 5 + cy : y + 5 - cy]);
          }));
        }
        if (Math.random() < .4) {                             // a stray little puff
          const bx = rnd(len), by = y - 2;
          for (let i = 0; i < 2 + rnd(3); i++) cells.push([bx + i, by]);
        }
        y += 3 + rnd(2);
      }
      const minX = Math.min(...cells.map(c => c[0])), maxX = Math.max(...cells.map(c => c[0]));
      const minY = Math.min(...cells.map(c => c[1])), maxY = Math.max(...cells.map(c => c[1]));
      const p = px();
      return {
        // curls lead the way it blows; last value: 0 at the tail, 1 at the curl
        cells: cells.map(([x, cy]) => [dir > 0 ? x - minX : maxX - x, cy - minY, (x - minX) / Math.max(1, maxX - minX)]),
        w: (maxX - minX + 1) * p, h: (maxY - minY + 1) * p, p,
        x: dir > 0 ? W * (Math.random() * .55 - .1) : W * (.45 + Math.random() * .55),
        above: null,                                         // in the sky above the roof, or below the platform (picked below)
        off: 10 + Math.random() * 150,                       // how far from the train
        speed: dir * (260 + Math.random() * 220),            // px per second, along the train
        age: 0, life: 1 + Math.random() * .6,
        color: COLORS[rnd(COLORS.length)],
      };
    }
    function spawn(dir) {
      const g = makeGust(dir), L = trainLines(), cx0 = g.x + g.w / 2;
      const tilt = (g.w / 2) * Math.max(Math.abs(L.roofM), Math.abs(L.edgeM));
      const roomAbove = L.roofAt(cx0) - g.h - tilt, roomBelow = H - L.edgeAt(cx0) - g.h - tilt;
      // mostly the sky above the roof, but only where there's space; otherwise below the platform
      g.above = roomAbove > 40 && (roomBelow < 40 || Math.random() < roomAbove / (roomAbove + roomBelow) + .15);
      g.off = 10 + Math.random() * Math.max(10, Math.min(150, (g.above ? roomAbove : roomBelow) - 14));
      return g;
    }

    // Drawn like hand-animated pixel art (see SLYNYRD's wind tutorial): flat colour, stepped at 12 frames a
    // second, each gust drawing itself on from the tail to the curl, then erasing from the tail
    const STEP = 1 / 12;
    function frame(t) {
      const dt = Math.min(.05, prevT ? (t - prevT) / 1000 : .016);
      prevT = t;
      tick += dt;
      if (tick >= STEP) {
        tick %= STEP;
        const L = trainLines();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.save();
        // never draw over the train: cut its band (roof line to platform edge) out of the drawing area
        ctx.beginPath();
        ctx.rect(0, 0, W, H);
        ctx.moveTo(0, L.roofAt(0)); ctx.lineTo(W / 2, L.roofAt(W / 2)); ctx.lineTo(W, L.roofAt(W));
        ctx.lineTo(W, L.edgeAt(W)); ctx.lineTo(W / 2, L.edgeAt(W / 2)); ctx.lineTo(0, L.edgeAt(0)); ctx.closePath();
        ctx.clip("evenodd");
        for (let i = gusts.length - 1; i >= 0; i--) {
          const g = gusts[i];
          g.age += STEP;
          if (g.age >= g.life) { gusts.splice(i, 1); continue; }
          const m = g.above ? L.roofM : L.edgeM;            // the train's slope on screen
          const k = Math.hypot(1, m);
          g.x += (g.speed / k) * STEP;                       // move along the train's diagonal
          const cx0 = g.x + g.w / 2;
          // keep the whole gust on screen: squeeze it closer to the train, or switch sides if there's no room
          const tilt = (g.w / 2) * Math.abs(m);             // the slant lifts one end of the gust
          const roomAbove = L.roofAt(cx0) - g.h - tilt - 4, roomBelow = H - L.edgeAt(cx0) - g.h - tilt - 4;
          if (g.above && roomAbove < 8 && roomBelow > roomAbove) g.above = false;
          else if (!g.above && roomBelow < 8 && roomAbove > roomBelow) g.above = true;
          const off = Math.max(4, Math.min(g.off, g.above ? roomAbove : roomBelow));
          const oy0 = g.above ? L.roofAt(cx0) - off - g.h : L.edgeAt(cx0) + off;
          const lineAtStart = oy0 - (g.w / 2) * m;           // the gust's left end, following the slope
          const head = Math.min(1, g.age / g.life / .45), tail = Math.max(0, (g.age / g.life - .5) / .5);
          ctx.globalAlpha = .85;
          ctx.fillStyle = g.color;
          const ox = Math.round(g.x / g.p) * g.p;
          for (const [cx, cy, at] of g.cells) {
            if (at > head || at < tail) continue;
            // step each column up or down with the slope, so lines stair-step like pixel art
            const sy = Math.round((lineAtStart + cx * g.p * m) / g.p) * g.p;
            ctx.fillRect(ox + cx * g.p, sy + cy * g.p, g.p, g.p);
          }
        }
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      if (gusts.length) raf = requestAnimationFrame(frame);
      else { raf = 0; prevT = 0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }
    }

    return (p) => {                                          // called every time the train moves
      if (last === null) { last = p; return; }
      const d = p - last; last = p;
      if (!d || !W) return;
      acc += Math.abs(d);
      while (acc > 220) {
        acc -= 220 + rnd(220);
        if (gusts.length < 6) gusts.push(spawn(d > 0 ? 1 : -1));
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };
  })();

  function render() {
    train.style.transform = `rotateX(-11deg) rotateY(${angle()}deg) translateX(${-pos}px)`;
    // The ground only spans from just before the nearest visible car into the distance
    // (anything closer would end up behind the camera)
    bed.style.left = `${pos - carW() * 1.3}px`;
    bed.style.width = `${carW() * 7}px`;
    const [a1, a2] = [pos - carW() * .6, pos + carW() * 1.2];     // wind markers: two points along the visible train
    windMarks.roofNear[0].style.left = windMarks.roofFar[0].style.left = windMarks.edge[0].style.left = `${a1}px`;
    windMarks.roofNear[1].style.left = windMarks.roofFar[1].style.left = windMarks.edge[1].style.left = `${a2}px`;
    updateCurrent();
    wind(pos);
  }

  function goTo(id, focus = false) {
    const i = SECTIONS.findIndex((s) => s.id === id);
    if (i < 0) return;
    if (focus) slots[i].querySelector(".car").focus({ preventScroll: true });
    glideTo(centers()[i]);
  }

  function step(dir) {
    const i = SECTIONS.findIndex((s) => s.id === currentCar);
    const next = SECTIONS[Math.max(0, Math.min(SECTIONS.length - 1, i + dir))];
    goTo(next.id, true);
  }

  function updateCurrent() {
    const cs = centers();
    const w = carW();
    let best = 0;
    let bestDist = Infinity;
    cs.forEach((c, i) => {
      const off = (c - pos) / w; // in car lengths; negative = closer to you
      // Slide each car's chrome reflection as it moves
      slots[i].firstElementChild.style.setProperty("--sx", (off * 0.5).toFixed(3));
      // Cars that pass you fade out before they get too close to the camera
      const vis = off < -1.15 ? Math.max(0, 1 - (-1.15 - off) / 0.35) : 1;
      slots[i].style.opacity = vis.toFixed(3);
      slots[i].style.visibility = vis <= 0 ? "hidden" : "";
      const d = Math.abs(c - pos);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    currentCar = SECTIONS[best].id;
    slots.forEach((s, i) => s.classList.toggle("is-current", i === best));
    $("#car-index").textContent = String(best + 1).padStart(2, "0");
    $("#car-name").textContent = SECTIONS[best].title;
    $$("#progress-track button").forEach((b, i) => b.classList.toggle("is-current", i === best));
    $("#prev-car").disabled = best === 0;
    $("#next-car").disabled = best === SECTIONS.length - 1;
    if (arrived && Math.abs(pos - minPos()) > 60) swipeHint.classList.add("seen");
  }
  window.addEventListener("resize", () => { pos = clampPos(pos); render(); });

  /* ---------- Smooth movement along the track ---------- */
  let glideTarget = null;
  let glideRaf = 0;
  function glideFrame() {
    const d = glideTarget - pos;
    if (Math.abs(d) < 0.4) {
      pos = glideTarget;
      stopGlide();
      render();
      return;
    }
    pos += d * 0.12;
    render();
    glideRaf = requestAnimationFrame(glideFrame);
  }
  function glideTo(x) {
    glideTarget = clampPos(x);
    if (reduceMotion) { pos = glideTarget; stopGlide(); render(); return; }
    if (!glideRaf) glideRaf = requestAnimationFrame(glideFrame);
  }
  function stopGlide() {
    cancelAnimationFrame(glideRaf);
    glideRaf = 0;
    glideTarget = null;
  }

  // Mouse wheel and trackpad move the train along its track
  viewport.addEventListener("wheel", (e) => {
    if (drag) { e.preventDefault(); return; } // don't slide the train out from under a click
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const from = glideTarget ?? pos;
    if ((d < 0 && from <= minPos() + 0.5) || (d > 0 && from >= maxPos() - 0.5)) return; // at an end: let the page scroll
    e.preventDefault();
    glideTo(from + (e.deltaMode === 1 ? d * 32 : d) * 1.6);
  }, { passive: false });

  const swipeHint = $("#swipe-hint");

  // Drag (mouse) or swipe (touch) along the train, with momentum when you let go
  let drag = null;
  let suppressClick = false;
  const dragScale = () => 1.25 / Math.cos((angle() * Math.PI) / 180); // screen px -> px along the angled train
  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    stopGlide();
    const car = e.target.closest("[data-open]");
    drag = { id: e.pointerId, type: e.pointerType, x: e.clientX, y: e.clientY, start: pos, moved: false, lastX: e.clientX, lastT: performance.now(), v: 0,
             car: car ? car.dataset.open : null, canDrag: arrived };
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (!drag.canDrag) return;
      if (Math.abs(dx) < (drag.type === "mouse" ? 10 : 6)) return; // a little wobble during a click isn't a drag
      if (drag.type !== "mouse" && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } // vertical swipe: let the page scroll
      drag.moved = true;
      viewport.classList.add("dragging");
    }
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT);
    drag.v = 0.8 * ((e.clientX - drag.lastX) / dt) + 0.2 * drag.v; // px per ms, smoothed
    drag.lastX = e.clientX;
    drag.lastT = now;
    pos = clampPos(drag.start - dx * dragScale());
    render();
  });
  function endDrag() {
    if (!drag) return;
    if (!drag.moved && drag.car) {
      // open the car the press started on, rather than relying on the browser's click
      // (which gets lost if the train moved under the pointer between press and release)
      const id = drag.car;
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      drag = null;
      requestOpen(id);
      return;
    }
    if (drag.moved) {
      suppressClick = true;
      viewport.classList.remove("dragging");
      const fresh = performance.now() - drag.lastT < 80; // still moving when released
      if (fresh && Math.abs(drag.v) > 0.05) {
        const fling = Math.max(-900, Math.min(900, drag.v * 320 * dragScale()));
        glideTo(pos - fling);
      }
      setTimeout(() => { suppressClick = false; }, 0);
    }
    drag = null;
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", () => { if (drag) viewport.classList.remove("dragging"); drag = null; });
  viewport.addEventListener("click", (e) => {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // Tabbing to a car brings it to the centre (and stops the browser from scrolling the box itself)
  viewport.addEventListener("focusin", (e) => {
    const slot = e.target.closest(".car-slot");
    if (slot && arrived && !drag) goTo(slot.dataset.id); // clicks open the car directly instead
  });
  viewport.addEventListener("scroll", () => { viewport.scrollLeft = 0; viewport.scrollTop = 0; });

  $("#prev-car").addEventListener("click", () => step(-1));
  $("#next-car").addEventListener("click", () => step(1));

  /* ---------- Boarding: open / close a car ---------- */
  let currentId = null;
  let busy = false;
  let openedByClick = false;
  let currentProject = null;      // "lineId/projectId" while a project window is open
  let projectByClick = false;
  const panel = $("#project-panel");
  const ppClose = $("#pp-close");

  function fillInterior(s) {
    const i = SECTIONS.indexOf(s);
    const next = SECTIONS[(i + 1) % SECTIONS.length];
    interior.style.setProperty("--line", s.color);
    $("#interior-kicker").textContent = s.id === "about"
      ? "Car 01 · The conductor's car"
      : `Car ${String(i + 1).padStart(2, "0")} of ${String(SECTIONS.length).padStart(2, "0")}`;
    $("#interior-title").textContent = s.title;
    const led = `${s.id === "about" ? `Meet your conductor, ${P.name}` : s.title}  •  Next car: ${next.title}  •  Stand clear of the closing doors, please  •  `;
    // Repeat the message so it always fills even very wide screens, then loop it seamlessly
    const half = led.repeat(Math.max(4, Math.ceil(420 / led.length)));
    const track = $("#led-track");
    track.textContent = half + half;
    track.style.animationDuration = `${Math.round(half.length * 0.2)}s`; // same speed for any message length
    iBody.innerHTML = s.id === "about" ? aboutContent() : lineContent(s);
    $("#interior-nav").innerHTML = walkNav(s);
    document.querySelectorAll(".ad-grid.seats").forEach(g => benchWatch.observe(g));
    requestAnimationFrame(markBenchEnds);
    scene.scrollTop = 0;
  }

  function boardingMessage(s) {
    return s.id === "about"
      ? `Now meeting your conductor, ${P.name}.`
      : `Now boarding: ${s.title}. ${s.projects.length} projects on board.`;
  }

  async function show(id) {
    const s = BY_ID[id];
    if (!s || currentId === id) return;

    // Already inside: walk through to the next car
    if (currentId) {
      hideProject();
      currentId = id;
      fillInterior(s);
      iBody.classList.remove("swap");
      void iBody.offsetWidth;
      iBody.classList.add("swap");
      $$(".car.doors-open", train).forEach((c) => c.classList.remove("doors-open"));
      carEl(id).classList.add("doors-open");
      goTo(id);
        announce(boardingMessage(s));
      closeBtn.focus({ preventScroll: true });
      return;
    }

    if (busy) { pendingOpen = id; return; }
    busy = true;
    goTo(id);
    carEl(id).classList.add("doors-open");
    announce(boardingMessage(s));
    await wait(reduceMotion ? 0 : 600);

    fillInterior(s);
    interior.hidden = false;
    document.body.classList.add("no-scroll");
    void interior.offsetWidth; // so the doors animate open
    interior.classList.add("open");
    currentId = id;
    closeBtn.focus({ preventScroll: true });
    busy = false;
    flushPending();
  }

  async function hide() {
    if (!currentId || busy) return;
    busy = true;
    const leaving = currentId;
    hideProject();
    interior.classList.remove("open");
    announce("Stand clear of the closing doors, please.");
    await wait(reduceMotion ? 0 : 750);

    interior.hidden = true;
    document.body.classList.remove("no-scroll");
    await wait(reduceMotion ? 0 : 150);
    $$(".car.doors-open", train).forEach((c) => c.classList.remove("doors-open"));
    currentId = null;
    busy = false;
    const car = carEl(leaving);
    if (car) car.focus({ preventScroll: true });
    flushPending();
  }

  /* ---------- Project window ---------- */
  function findProject(lineId, pid) {
    const line = BY_ID[lineId];
    if (!line || !line.projects) return null;
    const i = line.projects.findIndex((p) => p._id === pid);
    return i < 0 ? null : { line, p: line.projects[i], i };
  }

  function showProject(lineId, pid) {
    const found = findProject(lineId, pid);
    if (!found) return;
    const { line, p, i } = found;
    const key = `${lineId}/${pid}`;
    if (currentProject === key) return;
    currentProject = key;
    panel.style.setProperty("--line", line.color);
    $("#pp-meta").textContent = [p.year, line.title].filter(Boolean).join(" · ");
    $("#pp-title").textContent = p.title;
    $("#pp-content").innerHTML = projectContent(p);
    const prev = line.projects[i - 1];
    const next = line.projects[i + 1];
    const pbtn = (t, dir) => `<button type="button" class="walk-btn" data-project-swap="${esc(line.id)}/${esc(t._id)}">
        ${dir < 0 ? '<span aria-hidden="true">&larr;</span> ' : ""}<span class="walk-label">${esc(t.title)}</span>${dir > 0 ? ' <span aria-hidden="true">&rarr;</span>' : ""}</button>`;
    $("#pp-foot").innerHTML = `
      <div class="pp-pn">${prev ? pbtn(prev, -1) : ""}</div>
      ${p.link ? `<a class="exit-sign" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel || "View original")} <span aria-hidden="true">&#8599;</span></a>` : "<span></span>"}
      <div class="pp-pn right">${next ? pbtn(next, 1) : ""}</div>`;
    $(".pp-content", panel).scrollTop = 0;
    watchSkipButton();
    if (panel.hidden) {
      panel.hidden = false;
      void panel.offsetWidth;
      panel.classList.add("open");
    }
    ppClose.focus({ preventScroll: true });
    announce(`Now viewing: ${p.title}.`);
  }

  // The floating "Skip to photos" button: only when the photos start below the visible part of the window,
  // and only until you reach them
  let skipWatch = null;
  function watchSkipButton() {
    if (skipWatch) { skipWatch.disconnect(); skipWatch = null; }
    const box = $(".pp-content", panel), photos = $("#pp-photos"), float = $(".skip-float", panel);
    if (!photos || !float) return;
    requestAnimationFrame(() => {
      const below = photos.getBoundingClientRect().top - box.getBoundingClientRect().top > box.clientHeight * .85;
      float.hidden = !below;                                   // short write-up: the photos are already in view
      if (!below) return;
      skipWatch = new IntersectionObserver(([en]) => {
        float.classList.toggle("gone", en.isIntersecting || en.boundingClientRect.top < en.rootBounds.top);
      }, { root: box, rootMargin: "0px 0px -15% 0px" });
      skipWatch.observe(photos);
    });
  }

  function hideProject() {
    if (!currentProject) return;
    const key = currentProject;
    currentProject = null;
    panel.classList.remove("open");
    panel.hidden = true;
    $("#pp-content").innerHTML = ""; // removes the embed so the sketch stops running
    const card = $(`.ad-open[data-project="${CSS.escape(key)}"]`, iBody);
    if (card) card.focus({ preventScroll: true });
  }

  function requestProject(key) {
    projectByClick = true;
    location.hash = `/${key}`; // hashchange -> route() -> showProject()
  }

  function requestCloseProject() {
    if (projectByClick) {
      projectByClick = false;
      history.back(); // back to #/line -> route() -> hideProject()
    } else {
      history.replaceState(null, "", `#/${currentProject.split("/")[0]}`);
      hideProject();
    }
  }

  // URL routing: #/about, #/coding, #/coding/assignment-1 ... so every car and project has a shareable link
  async function route() {
    const [id, pid] = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
    if (!id) { hideProject(); if (currentId) hide(); return; }
    if (!BY_ID[id]) return;
    if (currentId !== id) await show(id);
    if (pid) showProject(id, pid);
    else hideProject();
  }
  window.addEventListener("hashchange", route);

  let pendingOpen = null;          // a car clicked while doors were still moving: opened as soon as they finish
  function flushPending() {
    if (!pendingOpen) return;
    const id = pendingOpen;
    pendingOpen = null;
    requestOpen(id);
  }

  function requestOpen(id) {
    if (busy) { pendingOpen = id; return; }
    if (currentId) {
      history.replaceState(null, "", `#/${id}`);
      show(id);
      return;
    }
    openedByClick = true;
    if (location.hash === `#/${id}`) show(id);
    else location.hash = `/${id}`;
  }

  function requestClose() {
    if (openedByClick) {
      openedByClick = false;
      history.back(); // hashchange -> hide()
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      hide();
    }
  }

  document.addEventListener("click", (e) => {
    const seat = e.target.closest(".ad-card");
    const proj = e.target.closest("[data-project]") || (seat && seat.querySelector("[data-project]"));
    if (proj) { requestProject(proj.dataset.project); return; }
    const swap = e.target.closest("[data-project-swap]");
    if (swap) {
      history.replaceState(null, "", `#/${swap.dataset.projectSwap}`);
      const [l, pid] = swap.dataset.projectSwap.split("/");
      showProject(l, pid);
      return;
    }
    if (e.target.closest("[data-close-project]")) { requestCloseProject(); return; }
    if (e.target.closest("[data-skip-photos]")) {
      const photos = $("#pp-photos");
      if (photos) {
        photos.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        photos.focus({ preventScroll: true });   // keyboard and screen-reader users land on the photos too
      }
      return;
    }
    const opener = e.target.closest("[data-open]");
    if (opener) { e.preventDefault(); requestOpen(opener.dataset.open); return; }
    const walker = e.target.closest("[data-walk]");
    if (walker) { requestOpen(walker.dataset.walk); return; }
    const scroller = e.target.closest("[data-scroll]");
    if (scroller) {
      e.preventDefault();
      document.getElementById(scroller.dataset.scroll).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const goto = e.target.closest("[data-goto]");
    if (goto) goTo(goto.dataset.goto, true);
  });
  closeBtn.addEventListener("click", requestClose);
  ppClose.addEventListener("click", requestCloseProject);

  document.addEventListener("keydown", (e) => {
    if (currentId) {
      if (e.key === "Escape") currentProject ? requestCloseProject() : requestClose();
      return;
    }
    if (e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });

  // Keep keyboard focus inside the open car
  interior.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const scope = currentProject ? panel : interior;
    const focusables = $$('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])', scope)
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Train arrival: it pulls in from the distance toward you ---------- */
  let arrived = false;
  function afterArrive() {
    if (arrived) return;
    arrived = true;
    train.classList.add("stopped");
    updateCurrent();
    announce(IDLE[0]);
    route(); // open a car straight away if the URL has #/something
  }

  if (reduceMotion) {
    pos = minPos();
    render();
    afterArrive();
  } else {
    const end = minPos();
    const start = end - carW() * 4.5;
    const t0 = performance.now();
    const dur = 3000;
    (function arrive(now) {
      const t = Math.min(1, (now - t0) / dur);
      pos = start + (end - start) * (1 - Math.pow(1 - t, 3)); // ease out
      render();
      if (t < 1) requestAnimationFrame(arrive);
      else afterArrive();
    })(t0);
  }
})();

/* Pizza rat cursor: the mouse turns to face the way you're moving it */
(function () {
  let lastX = null;
  let drift = 0;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (lastX !== null) {
      drift = drift * 0.6 + (e.clientX - lastX);   // smooths out tiny wobbles
      if (drift > 4) document.documentElement.classList.add("rat-right");
      else if (drift < -4) document.documentElement.classList.remove("rat-right");
    }
    lastX = e.clientX;
  }, { passive: true });
})();

