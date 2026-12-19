export type FormatSlug =
  | "vhs"
  | "vhs-c"
  | "hi8-video8"
  | "minidv"
  | "dvd"
  | "other";

export interface FormatEntry {
  slug: FormatSlug;
  title: string;
  placeholder: string;
  image: string;
  description: string;
  metaTitle?: string;
}

export const formatData: Record<FormatSlug, FormatEntry> = {
  vhs: {
    slug: "vhs",
    title: "VHS",
    placeholder: "Photo of a VHS tape",
    image: "/formats/vhs-tapes.png",
    description:
      "VHS was the standard videotape format in most home camcorders and VCRs from the late 1970s through the 2000s, storing video on a reel of magnetic tape inside a plastic cassette. This includes S-VHS (Super VHS), a higher-resolution version used by more serious home videographers from the late 1980s onward, which I convert the same way. The tape degrades a little more every time it's played and simply from sitting in storage, which is why converting to digital now preserves what's left of the picture and sound before further loss.",
  },
  "vhs-c": {
    slug: "vhs-c",
    title: "VHS-C",
    placeholder: "Photo of a VHS-C tape",
    image: "/formats/vhs-c-tape.png",
    description:
      "VHS-C is the compact version of VHS, made for smaller camcorders and playable in a standard VCR with an adapter. It uses the same magnetic tape and is prone to the same age-related picture loss, so the transfer process is the same careful frame-by-frame capture as full-size VHS.",
  },
  "hi8-video8": {
    slug: "hi8-video8",
    title: "Hi8 & Video8",
    placeholder: "Photo of a Hi8 tape",
    image: "/formats/hi8-tape.png",
    description:
      "Hi8 and Video8 were Sony's compact camcorder tape formats from the 1980s and 90s, with Hi8 offering a sharper, higher-resolution image than standard Video8. This also covers Digital8, which recorded a digital signal onto the same style of tape for cleaner picture quality with less generational loss. All three share the same small cassette shell, and playback decks for them are increasingly hard to find in good condition, which makes transferring sooner rather than later worthwhile.",
  },
  minidv: {
    slug: "minidv",
    title: "MiniDV",
    placeholder: "Photo of a MiniDV tape",
    image: "/formats/minidv.png",
    description:
      "MiniDV was the dominant digital camcorder tape format through the 2000s, known for sharp, stable picture quality. While the digital recording holds up well, the tapes and the decks that play them are aging, so transferring now protects the footage against a mechanical failure down the line.",
  },
  dvd: {
    slug: "dvd",
    title: "DVD",
    metaTitle: "DVD to digital conversion",
    placeholder: "A pile of DVDs catching the light",
    image: "/formats/dvd.jpg",
    description:
      "Home-recorded DVDs were how a lot of families saved their videos through the 2000s, whether burned on a DVD recorder or made from an earlier tape transfer. Burned discs don't last as long as most people expect, though. The recording layer slowly breaks down with age, scratches and disc rot can make a disc skip or stop playing altogether, and fewer computers and TVs come with a DVD drive each year. I copy the video off each disc into a digital file you can watch on any phone, computer or TV, and back up so your memories aren't relying on a single disc anymore.",
  },
  other: {
    slug: "other",
    title: "Something else",
    placeholder: "Photo of assorted cassette tapes",
    image: "/formats/other.png",
    description:
      "Got a format that's not listed here? Camcorder and video technology varied a lot over the decades, and there are more variants out there than most people expect. Get in touch with a photo of what you have and I'll let you know whether it's something I can convert.",
  },
};

export const formatSlugs = Object.keys(formatData) as FormatSlug[];

export const formatNavItems: { slug: FormatSlug; label: string }[] = [
  { slug: "vhs", label: "VHS" },
  { slug: "vhs-c", label: "VHS-C" },
  { slug: "hi8-video8", label: "Hi8 & Video8" },
  { slug: "minidv", label: "MiniDV" },
  { slug: "dvd", label: "DVD" },
  { slug: "other", label: "Other" },
];

export interface PartnerVertical {
  slug: string;
  title: string;
  teaser: string;
  heroHeadline: string;
  paragraphs: string[];
  image: string;
}

export const partnerVerticals: PartnerVertical[] = [
  {
    slug: "funeral-homes",
    title: "Funeral homes",
    image: "/partner/funeral-homes.png",
    teaser:
      "Families preparing a tribute video or memorial slideshow often turn up tapes of the person being remembered, a wedding, a birthday, a Christmas morning, that haven't been watched in years. Getting that footage into a shareable digital file means it can actually make it into the service instead of sitting untouched in a drawer.",
    heroHeadline:
      "Helping the families you serve bring old tapes into the tribute",
    paragraphs: [
      "When a family comes to you to plan a tribute video or memorial slideshow, there's often a box of old tapes sitting in the mix, a wedding video, a Christmas morning, a voice nobody's heard in years. Those tapes are usually the most meaningful part of the whole tribute, but they're also the hardest part to actually use, since most families don't have a working VCR anymore, let alone the patience to dig one out mid-arrangement.",
      "That's where I come in. You send the tapes my way, I convert them by hand, and the digital files come back to you ready to drop straight into the tribute. Let me know the service date when you send them through and I'll prioritise getting them back in time. Your name stays on the relationship, I just handle the part in between.",
    ],
  },
  {
    slug: "senior-living",
    title: "Senior living & memory care",
    image: "/partner/senior-living.png",
    teaser:
      "Move-in day and memory programs both tend to surface boxes of family tapes that residents and their families haven't seen in decades. Turning them into digital files gives residents something real to watch during memory care activities, and gives families an easy way to revisit those moments together.",
    heroHeadline:
      "Turning old family tapes into something residents can watch again",
    paragraphs: [
      "Move-in day and memory programs both have a way of surfacing boxes of family tapes, birthdays, holidays, home movies nobody in the family has watched since they were recorded. For residents living with memory loss, seeing that footage again can mean a lot more than a photo ever could.",
      "I convert those tapes into digital files your team or the resident's family can actually play, on a laptop, a TV, a tablet during a visit. If you're running memory programs or just want an easy way to help families preserve what they bring in, I can take the tape-handling part off your plate entirely.",
    ],
  },
  {
    slug: "genealogy",
    title: "Genealogy services",
    image: "/partner/genealogy.png",
    teaser:
      "Family history research doesn't stop at documents and photographs. Client families frequently hand over VHS and camcorder tapes discovered mid-search, hoping they hold footage of relatives now gone. Converting those tapes turns a fragile, unplayable artifact into something that can be shared with the whole family.",
    heroHeadline:
      "When the family history you're building turns up a tape nobody can play",
    paragraphs: [
      "Family history research has a habit of turning up more than documents and photographs. Client families often hand over a VHS or camcorder tape mid-search, hoping it holds footage of a relative who's since passed, sometimes not even sure what's actually on it.",
      "I convert those tapes into digital files that can be added straight into the family record you're building, and returned to your client in a format they can actually watch and share. If a tape shows up partway through a project, send it my way and I'll get it back to you without holding up your research.",
    ],
  },
  {
    slug: "professional-organizers",
    title: "Professional organisers",
    image: "/partner/professional-organizers.png",
    teaser:
      "Old tapes turn up constantly during decluttering and downsizing jobs, usually in a box nobody's opened in years, and clients rarely know what to do with them. Instead of the tapes going to landfill or back into storage, I can convert them so your client keeps the memories and still gets rid of the clutter.",
    heroHeadline:
      "That box of tapes your client can't part with? I'll take it from here",
    paragraphs: [
      "Old tapes turn up constantly during decluttering and downsizing jobs, usually forgotten at the bottom of a box, and clients rarely know what to do with them on the spot. It's an awkward moment: too meaningful to throw out, but not something anyone has a way to actually watch.",
      "Instead of that box going to landfill or straight into storage, I can convert the tapes so your client keeps the memories and you get to finish the job properly. You don't need to become the expert on old tape formats, just point them my way.",
    ],
  },
  {
    slug: "wedding-videographers",
    title: "Wedding & event videographers",
    image: "/partner/wedding-videographers.png",
    teaser:
      "When a booking calls for converting an older format you don't shoot on anymore, or your schedule is already full, I can take that job on as overflow work without it ever looking like it left your studio. It's a straightforward way to say yes to a client's older tapes without adding to your own workload.",
    heroHeadline:
      "A quiet overflow partner for the tape conversion jobs you'd rather not take on",
    paragraphs: [
      "Every so often a client shows up with a request outside what you shoot day to day, an older tape format you don't have the gear for anymore, or simply more conversion work than your schedule has room for that week.",
      "I can take that job on as overflow, working quietly in the background so it never looks like it left your studio. You keep the client relationship and hand off only the part you don't want to deal with yourself.",
    ],
  },
  {
    slug: "photo-studios",
    title: "Photo studios & scanning shops",
    image: "/partner/photo-studios.png",
    teaser:
      "Many photo and film scanning shops don't offer video tape conversion, which means a customer walks in with tapes and has to be turned away or sent elsewhere. Partnering means you can say yes to the whole box, photos, film, and tapes, while I handle the tape conversion quietly behind the scenes.",
    heroHeadline: "Say yes to the whole box, tapes included",
    paragraphs: [
      "A lot of photo and film scanning shops don't offer video tape conversion, which puts you in an awkward spot when a customer walks in with a box that's photos, film, and a few old VHS tapes mixed together. Turning away the tapes means turning away part of the job.",
      "Partnering with me means you can say yes to the whole box. I handle the tape conversion side quietly behind the scenes, and the finished files come back to you to hand over however you normally would.",
    ],
  },
];

export type FaqCategory =
  | "Tapes & formats"
  | "Process & timing"
  | "Delivery & payment";

export const faqCategories: FaqCategory[] = [
  "Tapes & formats",
  "Process & timing",
  "Delivery & payment",
];

export interface FaqEntry {
  cat: FaqCategory;
  q: string;
  a: string;
}

export const faqData: FaqEntry[] = [
  {
    cat: "Tapes & formats",
    q: "What types of tapes and discs can you convert?",
    a: "VHS makes up most of what comes through the door, but the other common home video formats are covered too, including S-VHS, VHS-C, Hi8, Video8, Digital8 and MiniDV, plus home-recorded DVDs. If yours isn't listed here, get in touch with a photo of it and I'll let you know whether it's something I can handle.",
  },
  {
    cat: "Tapes & formats",
    q: "Do you convert DVDs?",
    a: "Yes. Home-recorded DVDs are a flat $15 per disc, and they can go in the same order as your tapes. I copy the video off each disc into a digital file, delivered the same way as any tape transfer.",
  },
  {
    cat: "Tapes & formats",
    q: "What if a tape doesn't play or looks damaged?",
    a: "I clean and, if needed, repair tapes at no extra cost before transferring. Some very old or heavily damaged tapes still won't play well, and I'll always let you know before charging for anything unexpected.",
  },
  {
    cat: "Tapes & formats",
    q: "Can I mix VHS and other tape types in one order?",
    a: "Yes. I work with VHS, VHS-C, MiniDV, and Hi8 camcorder tapes, and pricing is based on the total number of tapes across all of these formats. DVDs can go in the same order too, at a flat $15 per disc.",
  },
  {
    cat: "Tapes & formats",
    q: "Do the lines at the bottom of my video mean something's wrong?",
    a: "Not at all. That strip of static is called overscan, and it exists on every VHS recording. Old CRT televisions trimmed a small border off the picture before displaying it, so nobody ever saw it. Flat screens don't trim anything, they show the full frame from edge to edge, which brings that hidden strip into view. The transfer hasn't introduced it, the tape has always carried it.",
  },
  {
    cat: "Tapes & formats",
    q: "Can you convert American NTSC tapes?",
    a: "Yes. NTSC VHS and camcorder tapes go through the same process as standard tapes, with nothing added to the price.",
  },
  {
    cat: "Tapes & formats",
    q: "Can you fix damaged or fragile tapes?",
    a: "Often, yes. Snapped tape, worn shells, and similar issues can usually be repaired free of charge before transferring. Every tape is assessed individually, and if one truly can't be saved, I'll let you know before doing any work.",
  },
  {
    cat: "Tapes & formats",
    q: "Will anything be cut from my tapes?",
    a: "Your home movies are left exactly as they are. The only material removed is taped TV shows and movies, along with blank or dead footage at the start and end. I'll only transfer TV content if you've asked me to.",
  },
  {
    cat: "Process & timing",
    q: "How do I send you my tapes?",
    a: "Pack them snugly in a sturdy box with some padding so they can't shift around in transit, and post them to me. I'd recommend sending them tracked and hanging on to your tracking number until I've confirmed they've arrived. Once your order arrives, I'll email you to confirm it's here safely. Prefer to skip the post? Local drop-off works too.",
  },
  {
    cat: "Process & timing",
    q: "How long does the whole process take?",
    a: "Most orders are converted and returned within one to two weeks of arriving, depending on how many tapes are in the queue ahead of yours. Larger orders or tapes needing repair can take a little longer, and you'll get updates so you always know where things stand.",
  },
  {
    cat: "Process & timing",
    q: "Why does digitising take a while?",
    a: "There's no way to speed up a tape. Capturing happens at playback speed, so an order of several two-hour tapes can take many hours before I've even started checking and preparing the files. Orders are worked through in the order they arrive.",
  },
  {
    cat: "Process & timing",
    q: "How do you protect my privacy?",
    a: "Everything is kept confidential. Your footage is only ever viewed as far as needed to check transfer quality. Files are handled on my own equipment, never shared or uploaded anywhere else, and your originals are returned to you along with your digital copies.",
  },
  {
    cat: "Delivery & payment",
    q: "What format will my videos be in?",
    a: "Everything is delivered as MP4, so the files open on Macs, Windows computers, phones and smart TVs without any fuss. Every tape gets its own file.",
  },
  {
    cat: "Delivery & payment",
    q: "Do I get my original tapes back?",
    a: "Yes. Your original tapes are returned to you along with your digital files, whether you dropped them off locally or mailed them in.",
  },
  {
    cat: "Delivery & payment",
    q: "Who covers return postage?",
    a: "The customer does, and it's billed on your final invoice. I use tracked postage so your tapes and files are covered the whole way back to you.",
  },
  {
    cat: "Delivery & payment",
    q: "When and how do I pay?",
    a: "Payment is only taken once your order is done. Card and bank deposit are both accepted, with no extra fees for bank deposit.",
  },
];

export interface ReviewEntry {
  name: string;
  text: string;
  rating: number;
  source?: "google";
}

// The real Google Business Profile listing for JR Vintage Media, so the
// Google badge on each review card can link visitors to the live reviews page.
export const googleBusinessUrl: string | null =
  "https://www.google.com/maps?cid=13556321375897771541";

export const reviewData: ReviewEntry[] = [
  {
    name: "Isobel",
    text: "Thanks JR Vintage Media for turning my old VCR and Handicam tapes from the 1990s into one easily watchable USB. Can't wait to surprise the family with a showing at Xmas! Fast efficient service at a reasonable price. Great that it's a local Sunshine Coast business too.",
    rating: 5,
    source: "google",
  },
  {
    name: "Sarah",
    text: "I can't recommend Jack highly enough! 🤩 Absolutely fantastic experience. Wonderfully friendly communication and exceptional professionalism.",
    rating: 5,
    source: "google",
  },
  {
    name: "Jayden",
    text: "Jack provided an outstanding service from start to finish. His professionalism, attention to detail, and genuine care for preserving precious memories really stood out. The quality of his work exceeded my expectations, and it was clear he took the time to handle everything with care. Communication was excellent throughout the process, and the turnaround was smooth and hassle-free. I highly recommend Jack to anyone looking to digitise and preserve their old tapes.",
    rating: 5,
    source: "google",
  },
  {
    name: "Michael",
    text: "Jack at JR Vintage Media has been absolutely fantastic to deal with. Super easy, accommodating and his workmanship is outstanding. We're so happy to get our old 8 mm footage from a handycam and review all the past videos/memories. We highly recommend JR Vintage.",
    rating: 5,
    source: "google",
  },
  {
    name: "Kaylene",
    text: "I highly recommend Jac for anyone wanting to preserve their precious memories. Jac transferred numerous old VHS tapes onto a USB for me, and I couldn't be happier with the service. Communication was excellent throughout the entire process, the turnaround was quick, and everything was handled professionally and reliably. The pricing was also very reasonable, making it fantastic value for the quality of service provided. Thank you, Jac, for making it so easy to relive these special memories!",
    rating: 5,
    source: "google",
  },
  {
    name: "Amanda",
    text: "Fantastic service transferring a 26 year old VHS tape to Google Drive folder. Done in no time at all and great communication all the way. Highly recommend.",
    rating: 5,
    source: "google",
  },
  {
    name: "Holly",
    text: "Couldn't recommend JR Vintage Media enough! Jack was so lovely and genuine. He converted my old VHS tapes and made the whole process really easy. The videos turned out amazing, and it means so much to have those memories preserved. Thanks again, Jack!",
    rating: 5,
    source: "google",
  },
  {
    name: "Jeff",
    text: "Very satisfied with the results Jack was able to achieve - especially given some of the VHS tapes were almost 40yrs old! Jack was easy to deal with, good communicator and kept me updated regarding progress (I provided a number of tapes). I would highly recommend him.",
    rating: 5,
    source: "google",
  },
  {
    name: "Terry",
    text: "Jack is very professional, easy to deal with and delivered on time. Great!",
    rating: 5,
    source: "google",
  },
  {
    name: "Azia",
    text: "Jack was really helpful getting my home videos converted to usb. He took good care of them all and the results were great. Really happy with the service, thank you!!",
    rating: 5,
    source: "google",
  },
  {
    name: "Michael",
    text: "Excellent service from this company. Multiple hours of footage transferred for our family so our happy memories are preserved for ever. Thanks very much Jack. Highly recommend.",
    rating: 5,
    source: "google",
  },
  {
    name: "Daniel",
    text: "Great service and communication! Would recommend for anyone wanting quick and easy physical to digital media transfers.",
    rating: 5,
    source: "google",
  },
  {
    name: "Kenny",
    text: "I had 3 tapes done and transferred to a memory stick. I am happy with the result. Timely turnaround as well.",
    rating: 5,
    source: "google",
  },
];

export const disclaimerText =
  "All tapes are handled with care. Due to the age and condition of some old VHS tapes, I cannot guarantee final quality or be liable for pre-existing damage or tape failure.";

export type DeliveryMethod = "usb" | "harddrive" | "youtube" | "drive";

export interface DeliveryCatalogEntry {
  id: DeliveryMethod;
  label: string;
  recommended?: boolean;
  desc: string;
  startingPrice?: number;
  note?: string;
}

export const deliveryCatalog: DeliveryCatalogEntry[] = [
  {
    id: "usb",
    label: "USB stick",
    recommended: true,
    desc: "A physical backup you can hold onto and hand down.",
    startingPrice: 20,
    note: "Price shown is the starting size. Once I know how much footage you have, I'll size it up if needed and confirm the final price before you're charged.",
  },
  {
    id: "harddrive",
    label: "External hard drive",
    desc: "Best for large or many-tape orders needing extra space.",
    startingPrice: 45,
    note: "Price shown is the starting size. Once I know how much footage you have, I'll size it up if needed and confirm the final price before you're charged.",
  },
  {
    id: "youtube",
    label: "Private YouTube link",
    desc: "Unlisted video links only you and family can view.",
    note: "Not every video can go up this way. YouTube's terms of service and community guidelines can flag or block certain content (for example, footage with copyrighted music or TV recordings), so an unlisted link isn't guaranteed to work for every tape.",
  },
  {
    id: "drive",
    label: "Google Drive",
    desc: "Files uploaded to a shared Drive folder.",
  },
];

export const stepLabels = ["Service", "Tapes & DVDs", "Storage", "Details", "Review"];
