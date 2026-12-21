/* Wenga shared features: menu, announcement bar, WhatsApp button, footer, scroll effects.
   Change phone numbers here and in contact.html only. */
(function () {
  var WA = [['0977 452 788', '260977452788'], ['0969 630 408', '260969630408'], ['0974 200 555', '260974200555'], ['0978 406 789', '260978406789']];
  var CALL = [['0966 003 777', '+260966003777'], ['0975 618 264', '+260975618264']];
  var EMAIL = 'tituschisenga2@gmail.com';
  var FB = 'https://www.facebook.com/profile.php?id=100067212668811';
  var PAGES = [['index', 'Home'], ['garment-design', 'Garment Design'], ['fashion-classes', 'Fashion Classes'], ['embroidery', 'Embroidery'], ['laundry', 'Laundry'], ['gallery', 'Gallery'], ['order', 'Order'], ['contact', 'Contact']];

  function norm(p) { p = (p || '').split('?')[0].split('#')[0].replace(/\/+$/, '').split('/').pop().replace(/\.html$/, ''); return p || 'index'; }
  var here = norm(location.pathname);

  // Menu button and active page
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('mainNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.innerHTML = open ? '&times;' : '&#9776;';
    });
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      if (norm(a.getAttribute('href')) === here) { a.classList.add('active'); }
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Announcement bar
  var header = document.querySelector('header');
  if (header && !document.querySelector('.announce')) {
    var bar = document.createElement('div');
    bar.className = 'announce';
    bar.innerHTML = 'Now taking orders. Message us on WhatsApp or <a href="order.html">use the order form</a>.';
    header.parentNode.insertBefore(bar, header);
  }

  // Footer
  var foot = document.querySelector('footer');
  if (foot) {
    var links = PAGES.map(function (p) { return '<a href="' + p[0] + '.html">' + p[1] + '</a>'; }).join('');
    var wa = WA.map(function (n) { return '<a href="https://wa.me/' + n[1] + '">WhatsApp: ' + n[0] + '</a>'; }).join('');
    var call = CALL.map(function (n) { return '<a href="tel:' + n[1] + '">Call: ' + n[0] + '</a>'; }).join('');
    foot.className = 'site-footer';
    foot.innerHTML =
      '<div class="foot-grid">' +
      '<div><h4>Wenga Best Tailors &amp; Tuition Center</h4><p>Garment design, fashion classes, embroidery and laundry, all in one place.</p><p class="slogan">Leave legacy to the Tailors</p><p style="margin-top:10px;"><b>Visit us:</b><br>NAPSA Building, Room 19,<br>Livingstone Road, Mazabuka</p><p style="margin-top:6px;">Mon-Wed 7:00 am - 6:00 pm<br>Thu 7:00 am - 3:00 pm<br>Fri 7:00 am - 5:30 pm<br>Sat 7:00 am - 3:00 pm<br>Sun and holidays: message us to confirm</p></div>' +
      '<div><h4>Pages</h4>' + links + '</div>' +
      '<div><h4>Contact us</h4>' + wa + call + '<a href="mailto:' + EMAIL + '">Email: ' + EMAIL + '</a><a href="' + FB + '">Facebook</a></div>' +
      '</div><div class="foot-pay"><h4>Ways to pay</h4><div class="chips"><span>FNB</span><span>Absa</span><span>Zanaco</span><span>MTN</span><span>Airtel</span><span>Zamtel</span></div><p>Message us for the payment details.</p></div><div class="foot-bottom">&copy; 2026 Wenga Best Tailors &amp; Tuition Center - Embroidery Design &amp; Laundry</div>';
  }

  // Floating WhatsApp button
  if (!document.querySelector('.wa-float')) {
    var f = document.createElement('a');
    f.className = 'wa-float';
    f.href = 'https://wa.me/' + WA[0][1] + '?text=' + encodeURIComponent('Hello Wenga Best Tailors, I would like to ask about your services.');
    f.setAttribute('aria-label', 'Chat on WhatsApp');
    f.innerHTML = '<svg viewBox="0 0 32 32"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.36.68 4.56 1.86 6.42L4 29l7.72-1.82a12 12 0 0 0 4.32.82C22.68 28 28 22.6 28 15.96 28 9.32 22.68 3 16.04 3zm0 22a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-4.58 1.08 1.14-4.46-.24-.38A9.9 9.9 0 0 1 6 15.04C6 9.5 10.5 5 16.04 5S26 9.5 26 15.96 21.58 25 16.04 25zm5.46-7.4c-.3-.14-1.76-.86-2.04-.96-.28-.1-.48-.14-.68.14-.2.3-.78.96-.96 1.16-.18.2-.34.22-.64.08-.3-.14-1.26-.46-2.4-1.48-.88-.8-1.48-1.76-1.66-2.06-.18-.3-.02-.46.14-.6.14-.14.3-.34.44-.52.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.52-.08-.14-.68-1.64-.92-2.24-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.52.08-.8.38-.28.3-1.04 1.02-1.04 2.5s1.06 2.9 1.22 3.1c.14.2 2.1 3.2 5.08 4.48.7.3 1.26.48 1.7.62.72.22 1.36.2 1.88.12.58-.08 1.76-.72 2-1.42.24-.7.24-1.3.18-1.42-.08-.12-.28-.2-.58-.34z"/></svg>';
    document.body.appendChild(f);
  }

  // Scroll reveal
  var secs = document.querySelectorAll('section');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(secs, function (s) { s.classList.add('reveal'); io.observe(s); });
  }

  // ===== Language switch: English / Nyanja (draft translations, please have a Nyanja speaker check them) =====
  var NY = {"Home": "Kunyumba", "Garment Design": "Kupanga Zovala", "Fashion Classes": "Maphunziro a Fashion", "Embroidery": "Embroidery", "Laundry": "Kuchapa Zovala", "Gallery": "Zithunzi", "Order": "Oda", "Contact": "Lumikizanani", "Quality garment design, fashion design classes, embroidery and laundry services, all in one place.": "Kupanga zovala zabwino, maphunziro a fashion, embroidery ndi kuchapa zovala, zonse pamalo amodzi.", "Order now": "Yitanitsani tsopano", "Our Services": "Ntchito Zathu", "Countrywide delivery": "Timatumiza dziko lonse", "Bulk orders welcome": "Maoda ambiri ndi olandiridwa", "Classes for beginners": "Maphunziro a oyamba", "Order on WhatsApp": "Yitanitsani pa WhatsApp", "Custom clothes made to fit you perfectly.": "Zovala zopangidwa kuti zikukwanireni bwino.", "See designs →": "Onani zovala →", "Learn fashion and design with hands-on tuition.": "Phunzirani fashion ndi kupanga zovala pochita nokha.", "Join a class →": "Lowani m'kalasi →", "Beautiful embroidery designs for any garment.": "Embroidery yokongola pa chovala chilichonse.", "See samples →": "Onani zitsanzo →", "Clean, fresh and neatly finished laundry.": "Zovala zoyera, zonunkhira bwino komanso zosamalidwa bwino.", "Book laundry →": "Yitanitsani kuchapa →", "How ordering works": "Momwe oda imagwirira ntchito", "Choose your style": "Sankhani kapangidwe", "Browse our gallery, or send us a photo of the style you like.": "Onani zithunzi zathu, kapena titumizireni chithunzi cha kapangidwe komwe mumakonda.", "Send your details": "Titumizireni zambiri zanu", "Fill in the order form with your measurements, or message us on WhatsApp.": "Lembani fomu ya oda ndi miyeso yanu, kapena titumizireni uthenga pa WhatsApp.", "Collect or get it delivered": "Tengani nokha kapena tikutumizirani", "We make it for you. Collect it, or we deliver countrywide.": "Timakupangirani. Mutha kutenga nokha, kapena timatumiza dziko lonse.", "Start your order": "Yambani oda yanu", "Our Work": "Zomwe Tapanga", "Tap any photo to see it bigger, then ask for that style on WhatsApp.": "Dinani chithunzi chilichonse kuti muchione chachikulu, kenako pemphani kapangidwe kameneko pa WhatsApp.", "Custom evening wear": "Zovala zamadzulo", "Satin dress, front, back and side": "Diresi ya satin, kutsogolo, kumbuyo ndi m'mbali", "Three-piece suit with bow tie": "Suti ya zidutswa zitatu ndi bow tie", "Embroidered African print top": "Pamwamba pa African print yokongoletsedwa", "Handmade tote bag": "Chikwama chopangidwa ndi manja", "Batik tote bag": "Chikwama cha batik", "Embroidered uniform caps and shirts": "Zipewa ndi malaya a yunifolomu okongoletsedwa", "See the full gallery": "Onani zithunzi zonse", "What customers say": "Zomwe makasitomala athu akunena", "A Wenga customer": "Kasitomala wa Wenga", "Bulk orders and countrywide delivery": "Maoda ambiri ndi kutumiza dziko lonse", "Schools, churches, companies and groups: uniforms, caps, badges and more. Tell us the quantity and your town, and we will quote you.": "Masukulu, mipingo, makampani ndi magulu: yunifolomu, zipewa, mabaji ndi zina. Tiuzeni kuchuluka ndi tauni yanu, ndipo tikupatsani mtengo.", "Request a quote": "Pemphani mtengo", "Contact us": "Lumikizanani nafe", "Questions": "Mafunso", "How do I place an order?": "Ndingayike bwanji oda?", "Use the order form, or message us on WhatsApp. Send a photo of the style you like and your measurements.": "Gwiritsani ntchito fomu ya oda, kapena titumizireni uthenga pa WhatsApp. Titumizireni chithunzi cha kapangidwe komwe mumakonda ndi miyeso yanu.", "Can I order in bulk?": "Kodi ndingayike maoda ambiri?", "Yes. We take bulk orders for uniforms, caps, badges and group outfits. Tell us the quantity and we will quote you.": "Inde. Timalandira maoda ambiri a yunifolomu, zipewa, mabaji ndi zovala za magulu. Tiuzeni kuchuluka ndipo tikupatsani mtengo.", "Do you deliver?": "Kodi mumatumiza?", "Yes, we deliver countrywide. Tell us your town and we will tell you the cost and time.": "Inde, timatumiza dziko lonse. Tiuzeni tauni yanu ndipo tikuuzani mtengo ndi nthawi.", "Can I learn fashion design with you?": "Kodi ndingaphunzire kupanga zovala nanu?", "Yes. Our classes are open to beginners and improvers. Message us for the class times and fees.": "Inde. Makalasi athu ndi a oyamba komanso omwe akupitiriza. Titumizireni uthenga kuti mudziwe nthawi za makalasi ndi ndalama.", "How can I pay?": "Ndingalipire bwanji?", "You can pay through FNB, Absa or Zanaco, or by MTN, Airtel or Zamtel mobile money. Message us for the payment details.": "Mutha kulipira kudzera ku FNB, Absa kapena Zanaco, kapena ndi mobile money ya MTN, Airtel kapena Zamtel. Titumizireni uthenga kuti tikupatseni zambiri zolipirira.", "What if I only have a photo of the style I want?": "Bwanji ngati ndili ndi chithunzi chokha cha kapangidwe komwe ndikufuna?", "Send it with your order. Do you want this style or similar? Tell us and we will make it for you.": "Titumizireni pamodzi ndi oda yanu. Mukufuna kapangidwe aka kapena kofanana nako? Tiuzeni ndipo tikupangirani.", "Visit us": "Tichezereni", "Monday to Wednesday: 7:00 am - 6:00 pm": "Lolemba mpaka Lachitatu: 7:00 am - 6:00 pm", "Thursday: 7:00 am - 3:00 pm": "Lachinayi: 7:00 am - 3:00 pm", "Friday: 7:00 am - 5:30 pm": "Lachisanu: 7:00 am - 5:30 pm", "Saturday: 7:00 am - 3:00 pm": "Loweruka: 7:00 am - 3:00 pm", "Sunday and public holidays: message us to confirm": "Lamulungu ndi masiku a tchuthi: titumizireni uthenga kuti mutsimikizire", "Get directions": "Pezani njira", "Map and hours": "Mapu ndi nthawi", "Ready to order?": "Mwakonzeka kuyitanitsa?", "Do you want this style or similar? Contact or message us on WhatsApp, by phone or by email.": "Mukufuna kapangidwe aka kapena kofanana nako? Lumikizanani nafe kapena titumizireni uthenga pa WhatsApp, pa foni kapena pa imelo.", "Garment design, fashion classes, embroidery and laundry, all in one place.": "Kupanga zovala, maphunziro a fashion, embroidery ndi kuchapa zovala, zonse pamalo amodzi.", "Visit us:": "Tichezereni:", "Mon-Wed 7:00 am - 6:00 pm": "Lolemba-Lachitatu 7:00 am - 6:00 pm", "Thu 7:00 am - 3:00 pm": "Lachinayi 7:00 am - 3:00 pm", "Fri 7:00 am - 5:30 pm": "Lachisanu 7:00 am - 5:30 pm", "Sat 7:00 am - 3:00 pm": "Loweruka 7:00 am - 3:00 pm", "Sun and holidays: message us to confirm": "Lamulungu ndi tchuthi: titumizireni uthenga kuti mutsimikizire", "Pages": "Masamba", "Find us on the map": "Tipezeni pa mapu", "Tap the button to open our exact location in Google Maps, then tap Directions.": "Dinani batani kuti mutsegule malo athu enieni pa Google Maps, kenako dinani Directions.", "Open our location in Google Maps": "Tsegulani malo athu pa Google Maps", "Message us for the payment details.": "Titumizireni uthenga kuti tikupatseni zambiri zolipirira.", "Do you want this style or similar? Contact us": "Mukufuna kapangidwe aka kapena kofanana nako? Lumikizanani nafe", "See our work": "Onani ntchito zathu", "What we make": "Zomwe timapanga", "Dresses, suits and shirts": "Madiresi, masuti ndi malaya", "Evening and wedding wear": "Zovala zamadzulo ndi zaukwati", "African print outfits with embroidered necklines": "Zovala za African print zokhala ndi makosi okongoletsedwa", "School and work uniforms": "Yunifolomu ya kusukulu ndi ya kuntchito", "Handmade bags": "Zikwama zopangidwa ndi manja", "Alterations and repairs": "Kusintha ndi kukonza zovala", "Prices depend on the style and fabric. Message us with your idea and we will give you a quote.": "Mitengo imadalira kapangidwe ndi nsalu. Titumizireni maganizo anu ndipo tikupatsani mtengo.", "Our Garments": "Zovala Zathu", "Neckline embroidery, yellow print": "Embroidery ya pakhosi, yellow print", "Neckline embroidery, blue print": "Embroidery ya pakhosi, blue print", "Neckline embroidery, gold print": "Embroidery ya pakhosi, gold print", "Do you want this style or similar?": "Mukufuna kapangidwe aka kapena kofanana nako?", "Contact or message us on WhatsApp, by phone or by email.": "Lumikizanani nafe kapena titumizireni uthenga pa WhatsApp, pa foni kapena pa imelo.", "Join a class": "Lowani m'kalasi", "What you will learn": "Zomwe mudzaphunzira", "Measuring and pattern making": "Kuyeza ndi kupanga mapatani", "Cutting and sewing techniques": "Njira zodulira ndi kusoka", "Fashion sketching and design": "Kujambula ndi kupanga fashion", "Embroidery and finishing": "Embroidery ndi kumaliza chovala", "Starting your own tailoring business": "Kuyamba bizinesi yanu yosoka", "Classes are open to beginners and improvers. Message us for the class times and fees.": "Makalasi ndi a oyamba komanso omwe akupitiriza. Titumizireni uthenga kuti mudziwe nthawi za makalasi ndi ndalama.", "Inside the Workshop": "Mkati mwa Malo Athu Osokera", "Tap a photo to see it bigger, then ask about classes on WhatsApp.": "Dinani chithunzi kuti muchione chachikulu, kenako funsani za makalasi pa WhatsApp.", "Machine sewing": "Kusoka ndi makina", "Stitching and measuring": "Kusoka ndi kuyeza", "Hands-on practice": "Kuchita nokha", "Learn to Make This": "Phunzirani Kupanga Izi", "Work made at Wenga Best Tailors. Our students learn these skills.": "Ntchito zopangidwa ku Wenga Best Tailors. Ophunzira athu amaphunzira maluso awa.", "Evening wear": "Zovala zamadzulo", "Satin dress": "Diresi ya satin", "Three-piece suit": "Suti ya zidutswa zitatu", "Neckline embroidery": "Embroidery ya pakhosi", "Interested in classes? Contact us": "Mukufuna makalasi? Lumikizanani nafe", "What we embroider": "Zomwe timaika embroidery", "Names, logos and badges on uniforms": "Mayina, ma logo ndi mabaji pa yunifolomu", "Decorative patterns on dresses and shirts": "Mapatani okongoletsa pa madiresi ndi malaya", "Custom designs for gifts and events": "Mapangidwe apadera a mphatso ndi zochitika", "Team and company wear": "Zovala za magulu ndi makampani", "Send us your design idea or logo and we will give you a price.": "Titumizireni maganizo anu a kapangidwe kapena logo yanu ndipo tikupatsani mtengo.", "Design Samples": "Zitsanzo za Mapangidwe", "Tap any photo to see it bigger, then order that design on WhatsApp.": "Dinani chithunzi chilichonse kuti muchione chachikulu, kenako yitanitsani kapangidwe kameneko pa WhatsApp.", "Embroidery Gallery": "Zithunzi za Embroidery", "Poppy design on knitwear": "Kapangidwe ka poppy pa zovala zoluka", "Flower design": "Kapangidwe ka duwa", "Names on towels": "Mayina pa matawulo", "Badges and patches": "Mabaji ndi mapachi", "Uniform caps and shirts": "Zipewa ndi malaya a yunifolomu", "Club and national badges": "Mabaji a makalabu ndi a dziko", "Rank and badge patches": "Mapachi a maudindo ndi mabaji", "Peacock hand embroidery": "Embroidery ya peacock yopangidwa ndi manja", "Do you want this design or similar?": "Mukufuna kapangidwe aka kapena kofanana nako?", "Do you want this design or similar? Contact us": "Mukufuna kapangidwe aka kapena kofanana nako? Lumikizanani nafe", "Laundry Services": "Ntchito Zochapa Zovala", "Clean, fresh and neatly pressed clothes, ready when you need them.": "Zovala zoyera, zonunkhira bwino komanso zosita bwino, zokonzeka mukazifuna.", "Book laundry": "Yitanitsani kuchapa", "Our services": "Ntchito zathu", "Washing": "Kuchapa", "Ironing and pressing": "Kusita", "Folding and neat packing": "Kupinda ndi kuyika bwino", "Uniforms, suits and dresses": "Yunifolomu, masuti ndi madiresi", "Bedding and household items": "Zogona ndi zinthu za m'nyumba", "Message us for prices and collection times.": "Titumizireni uthenga kuti mudziwe mitengo ndi nthawi zotengera zovala.", "How it works": "Momwe zimagwirira ntchito", "1. Send us a WhatsApp message or bring your clothes in.": "1. Titumizireni uthenga pa WhatsApp kapena bwerani ndi zovala zanu.", "2. We wash, iron and fold with care.": "2. Timachapa, kusita ndi kupinda mosamala.", "3. Collect your clothes fresh and ready to wear.": "3. Tengani zovala zanu zoyera ndi zokonzeka kuvala.", "Book your laundry": "Yitanitsani kuchapa zovala zanu", "Contact Us": "Lumikizanani Nafe", "Do you want this style or similar? Contact or message us on WhatsApp, call us, or send an email.": "Mukufuna kapangidwe aka kapena kofanana nako? Lumikizanani nafe pa WhatsApp, imbani foni, kapena titumizireni imelo.", "Chat on WhatsApp": "Lankhulani nafe pa WhatsApp", "Tap a number to open WhatsApp and send us a message.": "Dinani nambala kuti mutsegule WhatsApp ndi kutitumizira uthenga.", "Call us": "Tiimbireni", "Tap a number to call us.": "Dinani nambala kuti mutiimbire.", "Facebook and email": "Facebook ndi imelo", "Our address": "Adiresi yathu", "Opening hours": "Nthawi yotsegula", "Monday": "Lolemba", "Tuesday": "Lachiwiri", "Wednesday": "Lachitatu", "Thursday": "Lachinayi", "Friday": "Lachisanu", "Saturday": "Loweruka", "Sunday and public holidays": "Lamulungu ndi masiku a tchuthi", "Message us to confirm": "Titumizireni uthenga kuti mutsimikizire", "Ways to pay": "Njira zolipirira", "Banks: FNB, Absa, Zanaco. Mobile money: MTN, Airtel, Zamtel. Message us for the payment details.": "Mabanki: FNB, Absa, Zanaco. Mobile money: MTN, Airtel, Zamtel. Titumizireni uthenga kuti tikupatseni zambiri zolipirira.", "A gallery of outfits, embroidery, bags and our workshop.": "Zithunzi za zovala, embroidery, zikwama ndi malo athu osokera.", "All": "Zonse", "Outfits": "Zovala", "Bags": "Zikwama", "Workshop": "Malo osokera", "Evening dress": "Diresi yamadzulo", "Poppy knitwear embroidery": "Embroidery ya poppy pa zovala zoluka", "Uniform caps": "Zipewa za yunifolomu", "Club badges": "Mabaji a makalabu", "Rank patches": "Mapachi a maudindo", "Peacock embroidery": "Embroidery ya peacock", "Black tote bag": "Chikwama chakuda", "Fill in the order form, or contact or message us on WhatsApp, by phone or by email.": "Lembani fomu ya oda, kapena lumikizanani nafe kapena titumizireni uthenga pa WhatsApp, pa foni kapena pa imelo.", "Do you want this style or similar? Order now": "Mukufuna kapangidwe aka kapena kofanana nako? Yitanitsani tsopano", "Order Form": "Fomu ya Oda", "Tell us what you want, fill in your measurements, and send it to us on WhatsApp.": "Tiuzeni zomwe mukufuna, lembani miyeso yanu, ndipo titumizireni pa WhatsApp.", "Bulk orders and delivery countrywide": "Maoda ambiri ndi kutumiza dziko lonse", "Bulk orders for schools, churches, companies and groups: uniforms, caps, badges and more. Tell us the quantity and we will quote you.": "Maoda ambiri a masukulu, mipingo, makampani ndi magulu: yunifolomu, zipewa, mabaji ndi zina. Tiuzeni kuchuluka ndipo tikupatsani mtengo.", "We deliver countrywide. Tell us your town and we will tell you the delivery cost and time.": "Timatumiza dziko lonse. Tiuzeni tauni yanu ndipo tikuuzani mtengo wotumizira ndi nthawi.", "Your order": "Oda yanu", "Your name *": "Dzina lanu *", "Your phone number *": "Nambala yanu ya foni *", "What do you need? *": "Mukufuna chiyani? *", "Choose one": "Sankhani imodzi", "Garment design (dress, suit, outfit)": "Kupanga zovala (diresi, suti, chovala)", "Uniforms": "Yunifolomu", "Fashion class": "Kalasi ya fashion", "Other": "Zina", "Order type": "Mtundu wa oda", "Single order": "Oda imodzi", "Bulk order": "Oda yambiri", "How many?": "Zingati?", "Date you need it": "Tsiku lomwe mukuifuna", "Describe what you want": "Fotokozani zomwe mukufuna", "Delivery": "Kutumiza", "I will collect": "Ndidzatenga ndekha", "Deliver to my town": "Munditumizire ku tauni yanga", "Your town or province": "Tauni kapena chigawo chanu", "Your measurements (cm)": "Miyeso yanu (cm)", "Not sure how to measure? Leave this empty and we will measure you, or ask us on WhatsApp.": "Simukudziwa kuyeza? Siyani pomwepa ndipo tikuyezani, kapena mutifunse pa WhatsApp.", "Anything else?": "Kodi pali zina?", "Photo of the style you want (optional)": "Chithunzi cha kapangidwe komwe mukufuna (sizokakamiza)", "Add up to 3 photos of the style or sample you like. You can take a new photo or pick one from your gallery.": "Onjezani zithunzi mpaka zitatu za kapangidwe kapena chitsanzo chomwe mumakonda. Mutha kujambula chatsopano kapena kusankha pa gallery yanu.", "Send to which WhatsApp number?": "Titumize ku nambala iti ya WhatsApp?", "Please fill in your name, phone number and what you need.": "Chonde lembani dzina lanu, nambala ya foni ndi zomwe mukufuna.", "Send my order on WhatsApp": "Tumizani oda yanga pa WhatsApp", "This opens WhatsApp with your order already written. If you added photos and your phone offers the share list, choose WhatsApp and then our number. If WhatsApp opens without the photos, tap the + button in the chat and add them there.": "Izi zimatsegula WhatsApp ndi oda yanu yolembedwa kale. Ngati mwaika zithunzi ndipo foni yanu ikuwonetsa mndandanda wotumizira, sankhani WhatsApp kenako nambala yathu. Ngati WhatsApp itsegulidwa popanda zithunzi, dinani batani la + mu chat ndikuziika kumeneko.", "Need help?": "Mukufuna thandizo?", "Prefer to talk? Call or message us.": "Mukufuna kulankhula? Tiimbireni kapena titumizireni uthenga.", "PH:e.g. red evening dress with long sleeves": "mwachitsanzo diresi yofiira yamadzulo ya manja aatali", "PH:e.g. Chest 90, Waist 70, Hips 98, Length 110, Shoulder 38, Sleeve 58": "mwachitsanzo Chifuwa 90, Chiuno 70, Mchiuno 98, Utali 110, Phewa 38, Mkono 58", "PH:Colours, fabric, a photo you will send, and so on": "Mitundu, nsalu, chithunzi chomwe mudzatumiza, ndi zina"};
  var NYRE = [[/^Call: /, 'Imbani: '], [/^Email: /, 'Imelo: ']];
  var origText = new WeakMap();
  var ANN = { en: 'Now taking orders. Message us on WhatsApp or <a href="order.html">use the order form</a>.', ny: 'Tikulandira maoda tsopano. Titumizireni uthenga pa WhatsApp kapena <a href="order.html">gwiritsani ntchito fomu ya oda</a>.' };
  function applyLang(lang) {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) { list.push(n); }
    list.forEach(function (node) {
      var pe = node.parentElement;
      if (!pe || /SCRIPT|STYLE|NOSCRIPT/.test(pe.tagName) || pe.closest('.announce') || pe.closest('.lang-btn')) { return; }
      if (!origText.has(node)) { origText.set(node, node.nodeValue); }
      var orig = origText.get(node), key = orig.replace(/\s+/g, ' ').trim();
      if (!key) { return; }
      var out = null;
      if (lang === 'ny') {
        out = NY[key] || null;
        if (!out) { for (var i = 0; i < NYRE.length; i++) { if (NYRE[i][0].test(key)) { out = key.replace(NYRE[i][0], NYRE[i][1]); break; } } }
      }
      node.nodeValue = out ? orig.match(/^\s*/)[0] + out + orig.match(/\s*$/)[0] : orig;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[placeholder]'), function (el) {
      if (!el.hasAttribute('data-ph')) { el.setAttribute('data-ph', el.getAttribute('placeholder')); }
      var o = el.getAttribute('data-ph');
      el.setAttribute('placeholder', lang === 'ny' && NY['PH:' + o] ? NY['PH:' + o] : o);
    });
    var ab = document.querySelector('.announce');
    if (ab) { ab.innerHTML = ANN[lang]; }
    var lb = document.querySelector('.lang-btn');
    if (lb) { lb.textContent = lang === 'ny' ? 'English' : 'Nyanja'; }
    document.documentElement.lang = lang === 'ny' ? 'ny' : 'en';
  }
  var current = 'en';
  try { current = localStorage.getItem('wenga-lang') === 'ny' ? 'ny' : 'en'; } catch (e) {}
  var menuBtn = document.querySelector('.menu-btn');
  if (menuBtn && !document.querySelector('.lang-btn')) {
    var lb2 = document.createElement('button');
    lb2.className = 'lang-btn';
    lb2.type = 'button';
    lb2.textContent = 'Nyanja';
    lb2.setAttribute('aria-label', 'Change language');
    lb2.addEventListener('click', function () {
      current = current === 'ny' ? 'en' : 'ny';
      try { localStorage.setItem('wenga-lang', current); } catch (e) {}
      applyLang(current);
    });
    menuBtn.parentNode.insertBefore(lb2, menuBtn);
  }
  if (current === 'ny') { applyLang('ny'); }
})();

/* Visitor counting (GoatCounter: no cookies, no personal data) */
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.setAttribute('data-goatcounter', 'https://wengabesttailors.goatcounter.com/count');
  s.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(s);

  window.wengaTrack = function (name) {
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: name, title: name, event: true });
      }
    } catch (e) {}
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) { return; }
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me/') !== -1) {
      var m = h.match(/wa\.me\/(\d+)/);
      window.wengaTrack('whatsapp-tap-' + (m ? m[1] : 'unknown'));
    } else if (h.indexOf('tel:') === 0) {
      window.wengaTrack('call-tap-' + h.replace(/\D/g, ''));
    } else if (h.indexOf('mailto:') === 0) {
      window.wengaTrack('email-tap');
    } else if (h.indexOf('facebook.com') !== -1) {
      window.wengaTrack('facebook-tap');
    } else if (h.indexOf('maps.app.goo.gl') !== -1) {
      window.wengaTrack('directions-tap');
    }
  }, true);
})();
