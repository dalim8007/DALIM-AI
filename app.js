const content = {
 chat: ["AI Chat", "এখানে বাংলা/ইংরেজি AI চ্যাট যুক্ত হবে। এর জন্য নিরাপদ AI API ও সার্ভার প্রয়োজন।"],
 whatsapp: ["WhatsApp Business", "WhatsApp অটো-রিপ্লাই চালাতে Meta WhatsApp Cloud API, অনুমতি এবং একটি চালু webhook সার্ভার প্রয়োজন। এখনো সংযুক্ত নয়।"],
 social: ["Social Media Manager", "YouTube, Facebook Page, Instagram ও TikTok-এর কনটেন্ট প্রস্তুত ও অনুমোদিত প্রকাশের কাজ এখানে সাজানো হবে।"],
 video: ["Photo to Video", "ছবি দিয়ে কথা বলা, ভয়েস, সাবটাইটেল এবং HD/4K ভিডিও তৈরির জন্য ভিডিও জেনারেশন সেবা সংযুক্ত করতে হবে।"],
 construction: ["DINA Construction BD", "বাড়ির নকশা, 3D ধারণা, নির্মাণ খরচের হিসাব, কাস্টমার ও মার্কেটিং টুল এখানে থাকবে।"],
 tools: ["AI Tools", "অনুবাদ, ডকুমেন্ট, গবেষণা, ছবি ও অন্যান্য সহায়ক টুল এখানে যুক্ত হবে।"]
};
document.querySelectorAll("[data-feature]").forEach(btn => btn.addEventListener("click", () => {
  const item = content[btn.dataset.feature];
  document.getElementById("panel").innerHTML = `<h3>${item[0]}</h3><p>${item[1]}</p>`;
  document.getElementById("panel").scrollIntoView({behavior:"smooth",block:"nearest"});
}));
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}