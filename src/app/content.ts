export type Lang = 'en' | 'ka';

export const T: Record<Lang, Record<string, string>> = {en:{n1:'About',n2:'Roadmap',n3:'Team',cta:'Get updates',more:'Learn more',
h1:'Every grade. Every subject.<br><span>Explained visually.</span>',lead:'Visual is a learning platform for grades 1 to 12, with school books and video explanations that make every lesson click.',
fT:'Everything a student needs',fP:'One place for books and videos, built to follow the school curriculum.',
f1t:'Books for every grade',f1p:'School books from 1st to 12th grade, organized and easy to find.',f2t:'Video explanations',f2p:'Clear videos that walk through each topic, step by step.',f3t:'All subjects',f3p:'From the first lessons to the final year, every subject in one platform.',
gT:'Our goal',gP:'We want every student to have all their books in one place, each paired with clear video explanations, from 1st grade all the way to 12th.',
sT:'What’s coming',sP:'We’re just getting started. Here’s the plan.',
s1c:'Planned',s1t:'Books',s1p:'School books for grades 1 to 12.',s2c:'Planned',s2t:'Video explanations',s2p:'A video explanation for every book.',s3c:'Later',s3t:'More materials',s3p:'Texts, documents and extra learning content.',
tT:'Meet the team',tP:'We’re Kopa Kopa, five people building this together.',
jT:'Be the first to know',jP:'Leave your email and we’ll send you updates and previews.',ph:'Your email',send:'Notify me',ok:'Thank you! We’ll be in touch soon.',bad:'Please enter a valid email address.',err:'Something went wrong, please try again.'},
ka:{n1:'ჩვენ შესახებ',n2:'გეგმა',n3:'გუნდი',cta:'მიიღე სიახლეები',more:'გაიგე მეტი',
h1:'ყველა კლასი. ყველა საგანი.<br><span>ვიზუალურად ახსნილი.</span>',lead:'Visual არის სასწავლო პლატფორმა 1-დან 12-ე კლასამდე, სასკოლო წიგნებითა და ვიდეო ახსნებით, რომ ყველა გაკვეთილი გასაგები იყოს.',
fT:'ყველაფერი, რაც მოსწავლეს სჭირდება',fP:'წიგნები და ვიდეოები ერთ სივრცეში, სასკოლო პროგრამის შესაბამისად.',
f1t:'წიგნები ყველა კლასისთვის',f1p:'სასკოლო წიგნები 1-ლიდან მე-12 კლასამდე, მარტივად მოსაძებნი.',f2t:'ვიდეო ახსნები',f2p:'გასაგები ვიდეოები, რომლებიც თემას ეტაპობრივად განმარტავს.',f3t:'ყველა საგანი',f3p:'პირველი გაკვეთილებიდან ბოლო კლასამდე, ყველა საგანი ერთ პლატფორმაზე.',
gT:'ჩვენი მიზანი',gP:'გვინდა, რომ ყველა მოსწავლეს ჰქონდეს წიგნები ერთ სივრცეში, თითოეულს თან ახლდეს გასაგები ვიდეო ახსნა, 1-ლი კლასიდან მე-12 კლასამდე.',
sT:'რა მოდის',sP:'ჯერ მხოლოდ ვიწყებთ. აი ჩვენი გეგმა.',
s1c:'დაგეგმილია',s1t:'წიგნები',s1p:'სასკოლო წიგნები 1–12 კლასებისთვის.',s2c:'დაგეგმილია',s2t:'ვიდეო ახსნები',s2p:'ვიდეო ახსნა ყველა წიგნისთვის.',s3c:'მოგვიანებით',s3t:'დამატებითი მასალა',s3p:'ტექსტები, დოკუმენტები და სხვა სასწავლო მასალა.',
tT:'გაიცანი გუნდი',tP:'ჩვენ ვართ Kopa Kopa, ხუთი ადამიანი, რომლებიც ამას ერთად ვქმნით.',
jT:'გაიგე პირველმა',jP:'დატოვე შენი ელფოსტა და გამოგიგზავნით სიახლეებს და პრევიუებს.',ph:'შენი ელფოსტა',send:'შემატყობინეთ',ok:'მადლობა! მალე დაგიკავშირდებით.',bad:'გთხოვთ, შეიყვანოთ სწორი ელფოსტა.',err:'რაღაც შეფერხდა, სცადე თავიდან.'}};

export const NAMES: Record<Lang, string[]> = {en:['Luka Rubanovi','Nikoloz Kopaleishvili','Davit Kopaleishvili','Mariam Malania','Maria Xalichashvili'],ka:['ლუკა რუბანოვი','ნიკოლოზ კოპალეიშვილი','დავით კოპალეიშვილი','მარიამ მალანია','მარია ხალიჩაშვილი']};

export const ROLES: Record<Lang, string[]> = {en:['Programming, web builder, front-end + AI','Design','Creative ideas and strategies','Marketing','Management, working on the idea'],ka:['პროგრამირება, ვებ დეველოპერი, ფრონტენდი + AI','დიზაინი','შემოქმედებითი იდეები და სტრატეგიები','მარკეტინგი','მენეჯმენტი, იდეაზე მუშაობა']};

export const SHADES = ['#66BB69', '#4CAF50', '#43A046', '#388E3B', '#237D31', '#1B5E1F'];