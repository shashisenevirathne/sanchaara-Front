import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        home: 'Home',
        places: 'Places',
        all: 'All',
        reviews: 'Reviews',
        about: 'About',
        aboutText: 'Sanchaara is your trusted digital travel companion for exploring Sri Lanka. We provide detailed information on cultural landmarks, historical sites, scenic nature spots, wildlife, and must-visit attractions. Our mission is to make your journey seamless and memorable by offering insightful travel tips, route guidance, and local recommendations. Whether you are a first-time visitor or a seasoned traveler, Sanchaara helps you discover hidden gems and experience Sri Lanka like a local.',
        contact: 'Contact',
        faq: 'FAQ',
        gallery: 'Gallery',
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        submit: 'Submit',
        search: 'Search Places',
        routeInfo: 'Route information...',
        noPlaces: 'No places found',
        name: 'Name',
        email: 'Email',
        password: 'Password',
        comment: 'Comment',
        rating: 'Rating',
        welcome: 'Welcome to Sanchaara, your digital travel guide for Sri Lanka!',
        submitQuery: 'Submit Query',
        adminDashboard: 'Admin Dashboard',
        addPlace: 'Add Place',
        update: 'Update',
        delete: 'Delete',

        // Categories
        religious: 'Religious',
        nature: 'Nature',
        historical: 'Historical',
        scenictransport: 'Scenic/Transport',
        attraction: 'Attraction',
        cultural: 'Cultural',
        wildlife: 'Wildlife',
        beach: 'Beach',

        // Featured Destinations
        featuredDestinations: 'Featured Destinations',
        sigiriyaTitle: 'Sigiriya Rock Fortress',
        sigiriyaDesc: 'Ancient rock citadel and UNESCO World Heritage site with stunning frescoes and palace ruins.',
        toothTempleTitle: 'Temple of the Tooth',
        toothTempleDesc: 'Sacred Buddhist temple in Kandy housing the tooth relic of Buddha.',
        galleFortTitle: 'Galle Dutch Fort',
        galleFortDesc: 'Historic fortified city showcasing Dutch colonial architecture and maritime heritage.',

        // Travel Tips
        travelTips: 'Travel Tips',
        bestTime: '🌤️ Best Time to Visit',
        bestTimeDesc: 'December to March for west/south coasts. April to September for east coast and cultural triangle.',
        gettingAround: '🚗 Getting Around',
        gettingAroundDesc: 'Tuk-tuks for short distances, trains for scenic routes, and buses for budget-friendly travel.',
        localCuisine: '🍛 Local Cuisine',
        localCuisineDesc: "Try rice and curry, hoppers, kottu roti, and fresh tropical fruits. Don't miss Ceylon tea!",
        currency: '💰 Currency',
        currencyDesc: 'Sri Lankan Rupee (LKR). ATMs widely available. USD accepted at major hotels and tourist areas.',

        // Call to Action
        exploreSriLanka: 'Explore Sri Lanka',
        startJourney: 'Start your journey through the pearl of the Indian Ocean',
        discoverPlaces: 'Discover Places',

        // Travel Assistant
        travelAssistant: 'Travel Assistant',
        typeYourMessage: 'Type your message...',
        botDefault: "I didn't understand that.",
        errorServer: '⚠️ Error connecting to server',

            // ReviewPage
PlacesReviews : 'Places & Reviews',
searchPlace: 'Search Place',
noReviews: 'No reviews yet',
comment: 'Comment',
submit: 'Submit',
mustLoginReview: 'You must be logged in to add a review.',
loginPrompt: 'You need to log in to submit a review. Go to login page?',
yes: 'Yes',
no: 'No',
viewOnMap: 'View on Map',
all: 'All',
      }
    },

    si: {
      translation: {
        home: 'මුල් පිටුව',
        places: 'ස්ථාන',
        all: 'සියල්ල',
        reviews: 'විමර්ශන',
        about: 'පිළිබඳ',
        aboutText: 'සංචාර ශ්‍රී ලංකාව පිළිබඳ ඔබේ විශ්වාසදායක ඩිජිටල් සංචාර මිතුරා වේ. අපි සංස්කෘතික සංකේත, ඉතිහාසමය ස්ථාන, ස්වභාවික රූප සම්පත්, වනාන්තර හා නැරඹිය යුතු ප්‍රධාන ආකර්ෂණයන් පිළිබඳ විස්තරාත්මක තොරතුරු සපයනවා. ඔබේ ගමන පහසු, මතක තබාගන්නා සුළු හා සුවිශේෂී කර ගැනීමට සංචාර උපදෙස්, මාර්ග පෙන්වීම් සහ ප්‍රාදේශීය යෝජනා ලබා දෙන්නෙමු. ඔබ මුල්වරක් සංචාරය කරනවාද, නැතහොත් පළපුරුදු සංචාරකයෙක් වුවත්, සංචාරා ඔබට ශ්‍රී ලංකාවේ සඟවා ඇති රහස් ස්ථාන සොයා, දේශීය අත්දැකීම් ලබා ගැනීමට උපකාරී වේ.',
        contact: 'සම්බන්ධ වන්න',
        faq: 'නිතර අසන ප්‍රශ්න',
        gallery: 'ගැලරිය',
        login: 'පිවිසෙන්න',
        register: 'ලියාපදිංචි වන්න',
        logout: 'පිටවන්න',
        submit: 'ඉදිරිපත් කරන්න',
        search: 'ස්ථාන සොයන්න',
        routeInfo: 'මාර්ගය ගැන තොරතුරු...',
        noPlaces: 'ස්ථාන හමු නොවිණි',
        name: 'නම',
        email: 'විද්‍යුත් තැපෑල',
        password: 'මුරපදය',
        comment: 'අදහස්',
        rating: 'තරාතිරම',
        welcome: 'සංචාර, ශ්‍රී ලංකාවේ ඔබේ ඩිජිටල් සංචාරක මාර්ගෝපදේශකයට සාදරයෙන් පිළිගනිමු!',
        submitQuery: 'විමසුම ඉදිරිපත් කරන්න',
        adminDashboard: 'පරිපාලක උපකරණ පුවරුව',
        addPlace: 'ස්ථානය එකතු කරන්න',
        update: 'යාවත්කාලීන කරන්න',
        delete: 'මකන්න',

        // Categories
        religious: 'ආගමික',
        nature: 'ස්වභාවික',
        historical: 'ඉතිහාසය',
        scenictransport: 'දෘශ්‍ය/ප්‍රවාහන',
        attraction: 'ආකර්ශණ',
        cultural: 'සංස්කෘතිය',
        wildlife: 'වනාන්තරය',
        beach: 'වෙරළ',

        // Featured Destinations
        featuredDestinations: 'ප්‍රකට ගමනාන්ත',
        sigiriyaTitle: 'සීගිරිය ගල් බලකොටුව',
        sigiriyaDesc: 'අදිකාලීන ගල්නගරයක් සහ UNESCO ලෝක උරුම ස්ථානයක්. නවතින සිතුවම් සහ රාජමහාල වනාන්තර සහිතයි.',
        toothTempleTitle: 'දන්ත මාලිගාව',
        toothTempleDesc: 'බුද්ධ දන්ත කෑලයේ පිහිටි කන්ඩි බෞද්ධ පන්සලක්.',
        galleFortTitle: 'ගාලු ඩච් බලකොටුව',
        galleFortDesc: 'ඩච් කොලෝනිය අභිමාන සහ මුහුදු උරුමය පෙන්වන ඉතිහාසමය බලකොටුව.',

        // Travel Tips
        travelTips: 'සංචාර උපදෙස්',
        bestTime: '🌤️ සංචාරයට හොඳම කාලය',
        bestTimeDesc: 'බටහිර/දකුණු වෙරළ සඳහා දෙසැම්බර් සිට මාර්තු. නැගෙනහිර වෙරළ සහ සංස්කෘතික තුනක සඳහා අප්‍රේල් සිට සැප්තැම්බර්.',
        gettingAround: '🚗 ගමන් කිරීම',
        gettingAroundDesc: 'කෙටි දුරකට ටුක් ටුක්, දර්ශනීය මාර්ග සඳහා දුම්රිය, අඩු වියදම් සඳහා බස් යොදාගන්න.',
        localCuisine: '🍛 දේශීය ආහාර',
        localCuisineDesc: 'ඉරිස් සහ කරි, හොපර්, කොට්ටු රොටි, පළතුරු. සීලන් තේ අමතක නොකරන්න!',
        currency: '💰 මුදල්',
        currencyDesc: 'ශ්‍රී ලංකා රුපියල (LKR). ATM බොහෝදුරට ඇත. ප්‍රධාන හෝටල් සහ සංචාරක ප්‍රදේශවල USD පිළිගන්නා ලදි.',

        // Call to Action
        exploreSriLanka: 'ශ්‍රී ලංකාව සොයා බලන්න',
        startJourney: 'ඉන්දියානු සාගරයේ මනෝරම මනෝරමාව මඟින් ඔබේ ගමන ආරම්භ කරන්න',
        discoverPlaces: 'ස්ථාන සොයා බලන්න',

        // Travel Assistant
        travelAssistant: 'සංචාර උපකාරක',
        typeYourMessage: 'ඔබගේ පණිවිඩය ටයිප් කරන්න...',
        botDefault: 'මට ඒ තේරෙන්නේ නැහැ.',
        errorServer: '⚠️ සේවාදායකය සමඟ සම්බන්ධ වීමට දෝෂයක්',

        // ReviewPage


PlacesReviews: 'ස්ථාන සහ සමාලෝචන',
searchPlace: 'ස්ථාන සොයන්න',
noReviews: 'තවමත් විමර්ශන නැත',
comment: 'අදහස්',
submit: 'ඉදිරිපත් කරන්න',
mustLoginReview: 'විමර්ශනයක් එක් කිරීමට ඔබ පිවිසිය යුතුය.',
loginPrompt: 'විමර්ශනයක් ඉදිරිපත් කිරීමට ඔබ පිවිසිය යුතුය. පිවිසුම් පිටුවට යන්නද?',
yes: 'ඔව්',
no: 'නැත',
viewOnMap: 'මාර්ගයේ බලන්න',
all: 'සියල්ල',
      }
    },

    ta: {
      translation: {
        home: 'முகப்பு',
        places: 'இடங்கள்',
        all: 'அனைத்து',
        reviews: 'விமர்சனங்கள்',
        about: 'பற்றி',
        aboutText: 'சஞ்சாரா இலங்கையை ஆராய்ந்திட உங்கள் நம்பகமான டிஜிட்டல் பயண நண்பராக செயல்படுகிறது. பண்பாட்டு முக்கியத்துவம் வாய்ந்த இடங்கள், வரலாற்றுப் பின்னணி கொண்ட தளங்கள், இயற்கை அழகுகள், காட்டுஜீவன் மற்றும் பார்க்க வேண்டிய முக்கிய இடங்கள் பற்றிய விரிவான தகவல்களை நாங்கள் வழங்குகிறோம். பயண குறிப்புகள், வழிகாட்டல் மற்றும் உள்ளூர் பரிந்துரைகளை வழங்குவதன் மூலம் உங்கள் பயணத்தை எளிமையானதும் மறக்க முடியாததும் ஆக்குவதே எங்கள் நோக்கம். நீங்கள் முதல்முறை பயணி ஆனாலும் அல்லது அனுபவமுள்ள பயணி ஆனாலும், சஞ்சாரா உங்களுக்கு இலங்கையின் மறைமுகமான இடங்களை கண்டுபிடிக்கவும், உள்ளூர் அனுபவங்களை அனுபவிக்கவும் உதவுகிறது.',
        contact: 'தொடர்பு கொள்ளவும்',
        faq: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
        gallery: 'கேலரி',
        login: 'உள்நுழையவும்',
        register: 'பதிவு செய்யவும்',
        logout: 'வெளியேறவும்',
        submit: 'சமர்ப்பிக்கவும்',
        search: 'இடங்களைத் தேடவும்',
        routeInfo: 'வழி பற்றிய தகவல்...',
        noPlaces: 'இடங்கள் கிடைக்கவில்லை',
        name: 'பெயர்',
        email: 'மின்னஞ்சல்',
        password: 'கடவுச்சொல்',
        comment: 'கருத்து',
        rating: 'மதிப்பீடு',
        welcome: 'சஞ்சாராவுக்கு வரவேற்கிறோம், இலங்கைக்கு உங்கள் டிஜிட்டல் பயண வழிகாட்டி!',
        submitQuery: 'வினவலை சமர்ப்பிக்கவும்',
        adminDashboard: 'நிர்வாகி டாஷ்போர்டு',
        addPlace: 'இடத்தை சேர்க்கவும்',
        update: 'புதுப்பிக்கவும்',
        delete: 'நீக்கவும்',

        // Categories
        religious: 'மதம்',
        nature: 'பிரகிருதி',
        historical: 'வரலாறு',
        scenictransport: 'காட்சி/போக்குவரத்து',
        attraction: 'புகழ்பெற்ற இடங்கள்',
        cultural: 'கலாச்சாரம்',
        wildlife: 'காட்டுஜீவன்',
        beach: 'கடற்கரை',

        // Featured Destinations
        featuredDestinations: 'பிரபல இடங்கள்',
        sigiriyaTitle: 'சிகிரியா ராக் கோட்டை',
        sigiriyaDesc: 'பழங்காலக் கல் கோட்டை மற்றும் யூனெஸ்கோ உலகப் பாரம்பரியத் தளம். அழகான சித்திரங்கள் மற்றும் அரண்மனை உடைமைகள் உள்ளன.',
        toothTempleTitle: 'பல்லி பல் கோயில்',
        toothTempleDesc: 'கண்டி நகரில் பௌத்த பல் சின்னம் உள்ள புனித கோவில்.',
        galleFortTitle: 'காலி டச்சு கோட்டை',
        galleFortDesc: 'டச்சு காலோனியல் கட்டிடக்கலை மற்றும் கடல்சார் பாரம்பரியம் காட்டும் வரலாற்றுப் கோட்டை.',

        // Travel Tips
        travelTips: 'பயண குறிப்புகள்',
        bestTime: '🌤️ பயணத்திற்கான சிறந்த காலம்',
        bestTimeDesc: 'மேற்கும் தெற்கும் கடற்கரை: டிசம்பர்-மார்ச். கிழக்கு கடற்கரை மற்றும் பண்பாட்டு முக்கோணம்: ஏப்ரல்-செப்டம்பர்.',
        gettingAround: '🚗 சுற்றிச் செல்லும் வழிகள்',
        gettingAroundDesc: 'சுருக்கமான தூரத்திற்கு டக்-டக், காட்சியளிக்கும் வழிகளுக்கு ரயில்கள், குறைந்த செலவு பயணத்திற்கு பேருந்துகள்.',
        localCuisine: '🍛 உள்ளூர் உணவு',
        localCuisineDesc: 'அரிசி மற்றும் கறி, ஹாப்பர், காட்டு ரொட்டி, பழங்கள். சீலான் தேையை தவறாமல் சுவைக்கவும்!',
        currency: '💰 நாணயம்',
        currencyDesc: 'இலங்கை ரூபாய் (LKR). பல ஏ.டி.எம் க்கள் கிடைக்கும். முக்கிய ஹோட்டல்கள் மற்றும் சுற்றுலா பகுதிகளில் USD ஏற்கப்படுகிறது.',

        // Call to Action
        exploreSriLanka: 'இலங்கையை ஆராயவும்',
        startJourney: 'இந்தியா சமுத்திரத்தின் முத்து வழியாக உங்கள் பயணத்தை தொடங்குங்கள்',
        discoverPlaces: 'இடங்களை ஆராயவும்',

        // Travel Assistant
        travelAssistant: 'பயண உதவியாளர்',
        typeYourMessage: 'உங்கள் செய்தியை உள்ளிடவும்...',
        botDefault: 'நான் அதை புரிந்து கொள்ளவில்லை.',
        errorServer: '⚠️ சர்வருடன் இணைக்கும்போது பிழை',

        // Tamil
PlacesReviews: 'இடங்கள்',
searchPlace: 'இடங்களைத் தேடவும்',
noReviews: 'இன்னும் விமர்சனங்கள் இல்லை',
comment: 'கருத்து',
submit: 'சமர்ப்பிக்கவும்',
mustLoginReview: 'விமர்சனத்தை சேர்க்க உள்நுழைய வேண்டும்.',
loginPrompt: 'விமர்சனத்தை சமர்ப்பிக்க உள்நுழைய வேண்டும். உள்நுழைவு பக்கத்திற்கு செல்லவா?',
yes: 'ஆம்',
no: 'இல்லை',
viewOnMap: 'வரைபடத்தில் பார்வையிடவும்',
all: 'அனைத்து',
      }
    }
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
