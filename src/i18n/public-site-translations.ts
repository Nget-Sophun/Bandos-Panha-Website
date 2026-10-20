export type PublicLocale = 'en' | 'km';

export const publicLocales: Array<{
  code: PublicLocale;
  label: string;
  shortLabel: string;
  htmlLang: string;
}> = [
  { code: 'en', label: 'English', shortLabel: 'EN', htmlLang: 'en' },
  { code: 'km', label: 'Khmer', shortLabel: 'KH', htmlLang: 'km' },
];

export const defaultPublicLocale: PublicLocale = 'en';

export const publicLanguageStorageKey = 'bandos-panha-public-language';

// Khmer values intentionally mirror English for now.
// Translate values here part by part; any missing key safely falls back to the English text rendered by the page.
export const defaultKhmerTranslations: Record<string, string> = {
  // Navigation & Shell
  'About Bandos Panha': 'អំពី បណ្តុះបញ្ញា',
  'About School': 'អំពីសាលា',
  Admission: 'ការចុះឈ្មោះចូលរៀន',
  'Admissions & Registrar': 'ការិយាល័យចុះឈ្មោះ និងការសិក្សា',
  'All Campuses': 'សាខាទាំងអស់',
  'Articles and notices': 'អត្ថបទ និងសេចក្តីជូនដំណឹង',
  'Award & Certification': 'ពានរង្វាន់ និងវិញ្ញាបនបត្រ',
  'Award Ceremony': 'ពិធីប្រគល់ពានរង្វាន់',
  Campuses: 'សាខាសាលា',
  'Chinese Education': 'ការអប់រំភាសាចិន',
  'Chinese General Education': 'ចំណេះទូទៅភាសាចិន',
  'Contact Details': 'ព័ត៌មានទំនាក់ទំនង',
  'Contact Us': 'ទំនាក់ទំនង',
  'Core Program': 'កម្មវិធីសិក្សាគោល',
  'Core Programs': 'កម្មវិធីសិក្សាគោល',
  'English General Education': 'ចំណេះទូទៅភាសាអង់គ្លេស',
  English: 'English',
  'Explore all published campuses': 'ស្វែងយល់ពីសាខាដែលបានផ្សព្វផ្សាយទាំងអស់',
  'Featured campuses will appear here once published.': 'សាខាដែលបានជ្រើសរើសនឹងបង្ហាញនៅទីនេះនៅពេលបានផ្សព្វផ្សាយ។',
  'Government and Staff': 'គណៈគ្រប់គ្រង និងបុគ្គលិក',
  Home: 'ទំព័រដើម',
  Khmer: 'ភាសាខ្មែរ',
  'Khmer General Education': 'ចំណេះទូទៅភាសាខ្មែរ',
  'Learn More': 'ស្វែងយល់បន្ថែម',
  'News & Events': 'ព័ត៌មាន និងព្រឹត្តិការណ៍',
  'News & Updates': 'ព័ត៌មាន និងបច្ចុប្បន្នភាព',
  'Open Menu': 'បើកម៉ឺនុយ',
  'Open main map': 'បើកផែនទីធំ',
  'Our Campuses:': 'សាខារបស់យើង៖',
  'Policies & Term Condition': 'គោលការណ៍ និងលក្ខខណ្ឌ',
  'Policies & Terms': 'គោលការណ៍ និងលក្ខខណ្ឌ',
  'Privacy Policy': 'គោលការណ៍ភាពឯកជន',
  Programs: 'កម្មវិធីសិក្សា',
  'Published academic programs will appear here once they are available.':
    'កម្មវិធីសិក្សាដែលបានផ្សព្វផ្សាយនឹងបង្ហាញនៅទីនេះនៅពេលមាន។',
  'Published news and events will appear here once they are available.':
    'ព័ត៌មាន និងព្រឹត្តិការណ៍ដែលបានផ្សព្វផ្សាយនឹងបង្ហាញនៅទីនេះនៅពេលមាន។',
  'Read Full Story': 'អានព័ត៌មានពេញលេញ',
  Resources: 'ធនធាន',
  'School Calendar': 'ប្រតិទិនសាលា',
  'See All News': 'មើលព័ត៌មានទាំងអស់',
  'Switch language': 'ប្តូរភាសា',
  'Terms & Conditions': 'លក្ខខណ្ឌប្រើប្រាស់',
  'Tuition Fee': 'តម្លៃសិក្សា',
  'View All Campuses': 'មើលសាខាទាំងអស់',
  'View campuses': 'មើលសាខា',
  'View Campus': 'មើលសាខា',

  // Contact Page & Inquiry Form
  'Contact Bandos Panha': 'ទំនាក់ទំនងសាលា បណ្តុះបញ្ញា',
  "We are here to help you with admissions, programs, and general inquiries. Start your academic journey with Cambodia's leading educational institution.":
    'យើងនៅទីនេះដើម្បីជួយលោកអ្នកអំពីការចុះឈ្មោះចូលរៀន កម្មវិធីសិក្សា និងការសាកសួរទូទៅ។ ចាប់ផ្តើមដំណើរការសិក្សារបស់អ្នកជាមួយស្ថាប័នអប់រំឈានមុខគេនៅកម្ពុជា។',
  'Main Office': 'ការិយាល័យកណ្តាល',
  'Open main campus map': 'បើកផែនទីសាខាកណ្តាល',
  'Phone Support': 'ផ្នែកទំនាក់ទំនងតាមទូរស័ព្ទ',
  'Mon - Fri, 8:00 AM - 5:00 PM': 'ច័ន្ទ - សុក្រ, ៨:០០ ព្រឹក - ៥:០០ ល្ងាច',
  'Email Us': 'ផ្ញើអ៊ីមែលមកកាន់យើង',
  'Admissions and general inquiries': 'ការចុះឈ្មោះចូលរៀន និងការសាកសួរទូទៅ',
  'Send an Inquiry': 'ផ្ញើសំណួរ ឬការសាកសួរ',
  'Fill out the form below and our admissions team will contact you within 24 hours.':
    'សូមបំពេញទម្រង់បែបបទខាងក្រោម ហើយក្រុមការងារចុះឈ្មោះរបស់យើងនឹងទាក់ទងមកលោកអ្នកវិញក្នុងរយៈពេល ២៤ ម៉ោង។',
  'Full Name': 'ឈ្មោះពេញ',
  'Full Name *': 'ឈ្មោះពេញ *',
  'Your name': 'ឈ្មោះរបស់អ្នក',
  'Phone Number': 'លេខទូរស័ព្ទ',
  'Email Address': 'អាសយដ្ឋានអ៊ីមែល',
  'Email Address *': 'អាសយដ្ឋានអ៊ីមែល *',
  'Inquiry Type': 'ប្រភេទនៃការសាកសួរ',
  'New Admissions': 'ការចុះឈ្មោះចូលរៀនថ្មី',
  'Academic Programs': 'កម្មវិធីសិក្សា',
  'Career Opportunities': 'ឱកាសការងារ',
  'General Inquiries': 'ការសាកសួរទូទៅ',
  Message: 'សារ',
  'Message *': 'សារ *',
  'How can we help you?': 'តើយើងអាចជួយលោកអ្នកយ៉ាងដូចម្តេច?',
  'Submit Inquiry': 'ផ្ញើសំណួរ',
  'Sending Inquiry...': 'កំពុងផ្ញើសំណួរ...',
  'Inquiry Received': 'ទទួលបានសំណួររួចរាល់',
  'Send Another Inquiry': 'ផ្ញើសំណួរមួយទៀត',
  'Our Campus Location': 'ទីតាំងសាខារបស់យើង',
  'Explore our main campus facilities in the heart of Phnom Penh.':
    'ស្វែងយល់ពីបរិក្ខារ និងទីតាំងសាខាកណ្តាលរបស់យើងនៅកណ្តាលរាជធានីភ្នំពេញ។',
  'Open in Google Maps': 'បើកក្នុង Google Maps',
  'Visit Us Today': 'មកទស្សនាសាលាយើងថ្ងៃនេះ',
  'Campus tours are available every Tuesday and Thursday from 2:00 PM to 4:00 PM. No prior booking required for groups under five people.':
    'ដំណើរទស្សនកិច្ចសាលាមានរៀងរាល់ថ្ងៃអង្គារ និងថ្ងៃព្រហស្បតិ៍ ចាប់ពីម៉ោង ២:០០ រសៀល ដល់ ៤:០០ រសៀល។ មិនចាំបាច់កក់ទុកមុនសម្រាប់ក្រុមក្រោម ៥ នាក់ឡើយ។',
  'Our Campuses': 'សាខារបស់យើង',
  'Find the Bandos Panha campus nearest to you. Each published location offers the same standard of excellence with specialized local facilities.':
    'ស្វែងរកសាខាសាលា បណ្តុះបញ្ញា ដែលនៅជិតលោកអ្នកបំផុត។ គ្រប់ទីតាំងទាំងអស់ផ្តល់ជូននូវស្តង់ដារអប់រំគុណភាពខ្ពស់ដូចគ្នា។',
  Published: 'បានផ្សព្វផ្សាយ',
  Provinces: 'ខេត្ត',
  'View All Locations': 'មើលគ្រប់ទីតាំងទាំងអស់',
  Directions: 'ទិសដៅធ្វើដំណើរ',
  'Published campus information will appear here once it is available.':
    'ព័ត៌មានសាខាដែលបានផ្សព្វផ្សាយនឹងបង្ហាញនៅទីនេះនៅពេលមាន។',
  'Frequently Asked Questions': 'សំណួរដែលសួរញឹកញាប់',
  'How can I apply for the next academic year?':
    'តើខ្ញុំអាចដាក់ពាក្យចូលរៀនសម្រាប់ឆ្នាំសិក្សាបន្ទាប់ដោយរបៀបណា?',
  'You can apply directly through our online portal or visit any of our campuses to speak with an admissions officer. The next intake period starts in October, but we accept rolling applications for mid-year transfers.':
    'លោកអ្នកអាចដាក់ពាក្យស្នើសុំដោយផ្ទាល់តាមរយៈប្រព័ន្ធអនឡាញ ឬអញ្ជើញទៅកាន់សាខាណាមួយរបស់យើងដើម្បីពិភាក្សាជាមួយមន្ត្រីចុះឈ្មោះ។ វគ្គសិក្សាថ្មីចាប់ផ្តើមនៅខែតុលា ប៉ុន្តែយើងក៏ទទួលពាក្យសុំផ្ទេរការសិក្សាគ្រប់ពេលវេលាផងដែរ។',
  'Which campus should I contact for international programs?':
    'តើខ្ញុំគួរទាក់ទងសាខាណាសម្រាប់កម្មវិធីសិក្សាអន្តរជាតិ?',
  'While all campuses can provide initial information, the Tuol Kork Main Campus in Phnom Penh manages the coordination for all International Baccalaureate and foreign exchange programs.':
    'ខណៈពេលដែលគ្រប់សាខាទាំងអស់អាចផ្តល់ព័ត៌មានបឋមបាន សាខាកណ្តាលទួលគោកនៅភ្នំពេញ គឺជាអ្នកសម្របសម្រួលសម្រាប់កម្មវិធីអន្តរជាតិ និងការផ្លាស់ប្តូរការសិក្សាជាមួយបរទេស។',
  'Do you offer scholarships for new students?':
    'តើសាលាមានផ្តល់អាហារូបករណ៍សម្រាប់សិស្សថ្មីដែរឬទេ?',
  'Yes, Bandos Panha offers merit-based scholarships of up to 50% for high-achieving students. Financial aid is also available based on need-assessment. Please contact the Financial Aid office for details.':
    'បាទ/ចាស សាលា បណ្តុះបញ្ញា មានផ្តល់អាហារូបករណ៍ផ្អែកលើសមត្ថភាពរហូតដល់ ៥០% សម្រាប់សិស្សពូកែ។ ជំនួយឧបត្ថម្ភការសិក្សាក៏មានផ្តល់ជូនផ្អែកលើការវាយតម្លៃផងដែរ។ សូមទាក់ទងការិយាល័យអាហារូបករណ៍សម្រាប់ព័ត៌មានលម្អិត។',

  // Footer & Home Page
  'Cultivating intellectual growth and prestigious leadership through a curated educational experience rooted in Cambodian heritage.':
    'បណ្តុះបណ្តាលការរីកចម្រើនផ្នែកបញ្ញា និងភាពជាអ្នកដឹកនាំដ៏មានកិត្យានុភាព តាមរយៈបទពិសោធន៍អប់រំដ៏សម្បូរបែបដែលផ្សារភ្ជាប់ជាមួយវប្បធម៌ខ្មែរ។',
  'Empowering Generations with Knowledge and Virtue':
    'បណ្តុះបណ្តាលមនុស្សជំនាន់ក្រោយប្រកបដោយចំណេះដឹង និងគុណធម៌',
  'Explore Programs': 'ស្វែងយល់កម្មវិធីសិក្សា',
  'Contact Admissions': 'ទាក់ទងផ្នែកចុះឈ្មោះ',
  'A Legacy of Academic Integrity and Cambodian Cultural Heritage':
    'កេរដំណែលនៃសុចរិតភាពនៃការសិក្សា និងបេតិកភណ្ឌវប្បធម៌កម្ពុជា',
  'Discover our vision, values, and commitment to excellence in the pursuit of knowledge.':
    'ស្វែងយល់ពីចក្ខុវិស័យ តម្លៃ និងការប្តេជ្ញាចិត្តរបស់យើងចំពោះឧត្តមភាពក្នុងការស្វែងរកចំណេះដឹង។',
  'Dr. Som Nang, Founder': 'បណ្ឌិត សោម ណាង, ស្ថាបនិក',
  '20yr': '២០ ឆ្នាំ',
  'Since 2005': 'តាំងពីឆ្នាំ ២០០៥',
  'Since 2016': 'តាំងពីឆ្នាំ ២០១៦',

  // Campuses
  'Campus 1 - Tuol Kork': 'សាខាទី ១ - ទួលគោក',
  'Campus 2 - Dangkao': 'សាខាទី ២ - ដង្កោ',
  'Campus 3 - Kandal': 'សាខាទី ៣ - កណ្តាល',
  'Campus 4 - Takeo': 'សាខាទី ៤ - តាកែវ',
  'Campus 5 - Ta Khmau': 'សាខាទី ៥ - តាខ្មៅ',
  'Campus 6 - Samrong': 'សាខាទី ៦ - សំរោង',
  'Campus 7 - Prey Kabbas': 'សាខាទី ៧ - ព្រៃកប្បាស',
  'Campus 8 - Prey Kabbas': 'សាខាទី ៨ - ព្រៃកប្បាស',
  'Campus 9 - Samrong': 'សាខាទី ៩ - សំរោង',
  'Tuol Kork Campus': 'សាខាទួលគោក',
  'Dangkao Campus': 'សាខាដង្កោ',
  'Kandal Campus': 'សាខាកណ្តាល',
  'Takeo Campus': 'សាខាតាកែវ',
  'Ta Khmau Campus': 'សាខាតាខ្មៅ',
  'Samrong Campus': 'សាខាសំរោង',
  'Prey Kabbas Campus': 'សាខាព្រៃកប្បាស',
  'Battambang Campus': 'សាខាបាត់ដំបង',
  'Main Campus': 'សាខាកណ្តាល',
  'Head Office, Dangkao,Phnom Penh': 'ការិយាល័យកណ្តាល, ដង្កោ, រាជធានីភ្នំពេញ',
  'Phnom Penh': 'រាជធានីភ្នំពេញ',
  Kandal: 'ខេត្តកណ្តាល',
  Takeo: 'ខេត្តតាកែវ',
  'Ta Khmau, Kandal': 'ក្រុងតាខ្មៅ ខេត្តកណ្តាល',
  'Dangkao, Phnom Penh': 'ខណ្ឌដង្កោ រាជធានីភ្នំពេញ',
  'Central Phnom Penh': 'កណ្តាលរាជធានីភ្នំពេញ',
  'Prey Kabbas, Takeo': 'ស្រុកព្រៃកប្បាស ខេត្តតាកែវ',
  'Samrong, Takeo': 'ស្រុកសំរោង ខេត្តតាកែវ',
  'Prey Kabbas, Phnom Penh': 'ព្រៃកប្បាស រាជធានីភ្នំពេញ',
  'Samrong, Phnom Penh': 'សំរោង រាជធានីភ្នំពេញ',
  'Takeo, Phnom Penh': 'តាកែវ រាជធានីភ្នំពេញ',
  'Mon - Fri:7AM - 8PM': 'ច័ន្ទ - សុក្រ: ៧:០០ ព្រឹក - ៨:០០ យប់',
  'Mon - Sat: Open 24 hours': 'ច័ន្ទ - សៅរ៍: បើក ២៤ ម៉ោង',
  'Early Learning Focus': 'ការផ្តោតលើការរៀនកម្រិតដំបូង',
  'Eco-Forward Campus': 'សាខាបៃតងបរិស្ថាន',
  'Riverside Campus': 'សាខាមាត់ទន្លេ',
  'Northern Flagship': 'សាខាគំរូទិសខាងជើង',
  'Northwest Cambodia': 'ភាគពាយ័ព្យនៃកម្ពុជា',
  'Bilingual Elementary': 'បឋមសិក្សាទ្វេភាសា',
  'Bilingual elementary education': 'ការអប់រំបឋមសិក្សាទ្វេភាសា',
  'Early childhood and primary education': 'ការអប់រំកុមារតូច និងបឋមសិក្សា',
  'Dedicated to providing high-quality bilingual elementary education in a vibrant urban setting.':
    'ប្តេជ្ញាផ្តល់ការអប់រំបឋមសិក្សាទ្វេភាសាប្រកបដោយគុណភាពខ្ពស់ក្នុងបរិយាកាសទីក្រុងដ៏រស់រវើក។',
  'Focusing on early childhood and primary education in a boutique, high-security setting.':
    'ផ្តោតលើការអប់រំកុមារតូច និងបឋមសិក្សាក្នុងបរិស្ថានមានសុវត្ថិភាពខ្ពស់ និងយកចិត្តទុកដាក់បំផុត។',
  'Located in the heart of the educational district, providing easy access for families in central Phnom Penh.':
    'ស្ថិតនៅចំកណ្តាលតំបន់អប់រំ ដែលផ្តល់ភាពងាយស្រួលដល់ក្រុមគ្រួសារនៅកណ្តាលរាជធានីភ្នំពេញ។',
  'Our newest facility featuring expansive outdoor sports complexes and aquatic centers.':
    'ទីតាំងថ្មីបំផុតរបស់យើងដែលបំពាក់នូវទីលានកីឡាក្រៅផ្ទះដ៏ធំទូលាយ និងមជ្ឈមណ្ឌលហែលទឹក។',
  "Our Northern flagship campus blending modern education with Cambodia's cultural heritage.":
    'សាខាគំរូភាគខាងជើងរបស់យើងដែលរួមបញ្ចូលគ្នានូវការអប់រំបែបទំនើបជាមួយនឹងបេតិកភណ្ឌវប្បធម៌កម្ពុជា។',
  'Our riverside campus offering breathtaking views and a tranquil learning environment for secondary students.':
    'សាខាមាត់ទន្លេរបស់យើងផ្តល់នូវទេសភាពស្រស់ត្រកាល និងបរិយាកាសសិក្សាដ៏ស្ងប់ស្ងាត់សម្រាប់សិស្សមធ្យមសិក្សា។',
  'An eco-forward campus designed to foster environmental awareness among students.':
    'សាខាបៃតងដែលត្រូវបានរចនាឡើងដើម្បីបណ្តុះការយល់ដឹងអំពីបរិស្ថានក្នុងចំណោមសិស្សានុសិស្ស។',
  'Modern learning rooted in Cambodian heritage': 'ការរៀនសូត្របែបទំនើបដែលចាក់ឫសក្នុងបេតិកភណ្ឌខ្មែរ',
  'International-standard education for Northwest Cambodia': 'ការអប់រំស្តង់ដារអន្តរជាតិសម្រាប់តំបន់ពាយ័ព្យនៃប្រទេសកម្ពុជា',
  'Accessible learning in a central city location': 'ការសិក្សាប្រកបដោយភាពងាយស្រួលនៅកណ្តាលទីក្រុង',
  'Tranquil secondary learning environment': 'បរិយាកាសសិក្សាកម្រិតមធ្យមសិក្សាដ៏ស្ងប់ស្ងាត់',
  'Environmental awareness and community learning': 'ការយល់ដឹងអំពីបរិស្ថាន និងការរៀនសូត្រក្នុងសហគមន៍',
  'The leading provider of international standard education in Northwest Cambodia.':
    'អ្នកផ្តល់ការអប់រំស្តង់ដារអន្តរជាតិឈានមុខគេនៅតំបន់ពាយ័ព្យនៃប្រទេសកម្ពុជា។',
  'Green learning spaces': 'កន្លែងសិក្សាបៃតង',
  'Language labs': 'បន្ទប់ពិសោធន៍ភាសា',
  'Multilingual library': 'បណ្ណាល័យពហុភាសា',
  'Primary resource center': 'មជ្ឈមណ្ឌលធនធានបឋមសិក្សា',
  'Regional library': 'បណ្ណាល័យប្រចាំតំបន់',
  'Research center': 'មជ្ឈមណ្ឌលស្រាវជ្រាវ',
  'Science & ICT': 'វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យា ICT',
  'Secondary science': 'វិទ្យាសាស្ត្រកម្រិតមធ្យម',
  'Applied science': 'វិទ្យាសាស្ត្រអនុវត្ត',
  'Sports & Wellness': 'កីឡា និងសុខុមាលភាព',
  'Sports complex': 'មជ្ឈមណ្ឌលកីឡា',
  'STEM studios': 'ស្ទូឌីយោ STEM',
  'Wellness labs': 'បន្ទប់ពិសោធន៍សុខុមាលភាព',
  'Elementary library': 'បណ្ណាល័យបឋមសិក្សា',
  'Environmental studies': 'ការសិក្សាអំពីបរិស្ថាន',
  'Outdoor sports and wellness facilities': 'បរិក្ខារកីឡាក្រៅផ្ទះ និងសុខុមាលភាព',
  '50,000+ Titles': 'សៀវភៅជាង ៥០,០០០ ក្បាល',

  // Staff Roles & Titles
  Principal: 'នាយកសាលា',
  principal: 'នាយកសាលា',
  'Principal Profile': 'ប្រវត្តិរូបនាយកសាលា',
  'Managing Director': 'នាយកប្រតិបត្តិ',
  'Vice-Managing Director': 'អនុប្រធាននាយកប្រតិបត្តិ',
  'Branch Manager': 'ប្រធានសាខា',
  'Branch Manager (B8)': 'ប្រធានសាខា (B8)',
  'Academic Office Manager': 'ប្រធានការិយាល័យសិក្សា',
  'Admin & HR Manager': 'ប្រធានរដ្ឋបាល និងធនធានមនុស្ស',
  'Account Supervisor': 'ប្រធានត្រួតពិនិត្យគណនេយ្យ',
  'Technical & Innovative Manager': 'ប្រធានផ្នែកបច្ចេកទេស និងនវានុវត្តន៍',

  // Site Settings
  'Bandos Panha Educational Institution': 'គ្រឹះស្ថានអប់រំ បណ្តុះបញ្ញា',
  'Bandos Panha International Academy': 'វិទ្យាស្ថានអន្តរជាតិ បណ្តុះបញ្ញា',
  'Bandos Panha International School': 'សាលាអន្តរជាតិ បណ្តុះបញ្ញា',
  'Bandos Panha': 'បណ្តុះបញ្ញា',
  'About Bandos Panha Page': 'ទំព័រអំពី បណ្តុះបញ្ញា',
  'Award And Certification Page': 'ទំព័រពានរង្វាន់ និងវិញ្ញាបនបត្រ',
  'Government And Staff Display': 'ការបង្ហាញគណៈគ្រប់គ្រង និងបុគ្គលិក',
  'Home Page': 'ទំព័រដើម',
  'Policies And Terms Page': 'ទំព័រគោលការណ៍ និងលក្ខខណ្ឌ',
  'Official School Name For Review': 'ឈ្មោះសាលាផ្លូវការសម្រាប់ការត្រួតពិនិត្យ',

  // News & Events
  'SPECIAL EVENT FOR THE NEW ACADEMIC YEAR 2026–2027': 'ព្រឹត្តិការណ៍ពិសេសសម្រាប់ឆ្នាំសិក្សាថ្មី ២០២៦–២០២៧',
  'Grand Opening of the 9th Campus: A New Era of Learning': 'ពិធីសម្ពោធជាផ្លូវការនូវសាខាទី ៩: យុគសម័យថ្មីនៃការរៀនសូត្រ',
  'ONLY 1 DAY LEFT!': 'នៅសល់តែ ១ ថ្ងៃទៀតប៉ុណ្ណោះ!',
  'Expanding our horizons to meet the growing needs of the next generation. Join us as we explore the state-of-the-art facilities designed for holistic development.':
    'ពង្រីកការអភិវឌ្ឍន៍របស់យើងដើម្បីឆ្លើយតបនឹងតម្រូវការរបស់មនុស្សជំនាន់ក្រោយ។ ចូលរួមជាមួយយើងដើម្បីទស្សនាបរិក្ខារទំនើបៗដែលរចនាឡើងសម្រាប់ការអភិវឌ្ឍគ្រប់ជ្រុងជ្រោយ។',
  achievement: 'សមិទ្ធផល',
  notice: 'សេចក្តីជូនដំណឹង',
  news: 'ព័ត៌មាន',

  // Policies & Awards
  general_terms: 'លក្ខខណ្ឌទូទៅ',
  'Refund Policy | Withdrawal and refund requests are reviewed according to the published academic term policy.':
    'គោលការណ៍បង្វិលសងប្រាក់ | ការស្នើសុំដកពាក្យ និងបង្វិលសងប្រាក់ត្រូវបានពិនិត្យស្របតាមគោលការណ៍នៃវគ្គសិក្សាដែលបានផ្សព្វផ្សាយ។',
  'Proud to receive this certificate and grateful for the opportunity to learn, grow, and improve. Every certificate is not just a piece of paper — it represents effort, learning, and progress. 🚀 One more step forward. Keep learning, keep growing, keep going! 💪📚':
    'ពិតជាមានមោទនភាពដែលទទួលបានវិញ្ញាបនបត្រនេះ និងថ្លែងអំណរគុណចំពោះឱកាសក្នុងការរៀនសូត្រ រីកចម្រើន និងអភិវឌ្ឍខ្លួន។ គ្រប់វិញ្ញាបនបត្រទាំងអស់មិនមែនគ្រាន់តែជាក្រដាសមួយសន្លឹកនោះទេ — វាជាតំណាងឱ្យការខិតខំប្រឹងប្រែង ការរៀនសូត្រ និងការរីកចម្រើន។ 🚀 ឈានមួយជំហានទៅមុខទៀត។ បន្តរៀនសូត្រ បន្តរីកចម្រើន បន្តដំណើរទៅមុខ! 💪📚',
};

export function normalizeTranslationKey(text: string) {
  return text.trim().replace(/\s+/g, ' ');
}

export function isPublicLocale(value: string | null | undefined): value is PublicLocale {
  return value === 'en' || value === 'km';
}

export function getPublicLocaleConfig(locale: PublicLocale) {
  return publicLocales.find((item) => item.code === locale) ?? publicLocales[0];
}

export function translatePublicText(text: string, locale: PublicLocale, translations: Record<string, string>) {
  if (locale === 'en') {
    return text;
  }

  const trimmedText = text.trim();

  if (!trimmedText) {
    return text;
  }

  const translatedText = translations[normalizeTranslationKey(trimmedText)] ?? trimmedText;

  return text.replace(trimmedText, translatedText);
}
