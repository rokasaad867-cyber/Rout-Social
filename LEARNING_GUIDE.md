# دليل مذاكرة Social Connect 👋

الدليل ده معمول عشان تقدري تفهمي المشروع وتعيدي بناءه بنفسك خطوة خطوة. ابدأي من `src/main.jsx`، بعدين `src/App.jsx`، وبعدين أي صفحة عايزة تذاكريها.

## شكل الفولدرات

- `src/pages/`: كل شاشة كاملة، زي `FeedPage.jsx` و`ProfilePage.jsx`.
- `src/components/`: أجزاء صغيرة بنستخدمها في أكتر من مكان، زي `Avatar.jsx` و`PostCard.jsx`.
- `src/api/`: إعداد Axios في `client.js`، وكل طلبات السيرفر في `services.js`، ورسائل الخطأ الآمنة في `errors.js`.
- `src/context/`: بيانات الدخول والإشعارات اللي أجزاء كتير محتاجاها.
- `src/hooks/`: منطق متكرر، زي تحميل البوستات في `usePosts.js`.
- `src/styles.css`: ألوان وستايلات عامة مع Tailwind.

## Components

الـ component هو function بترجع جزء من واجهة React. مثال: `Avatar.jsx` بيرسم صورة الشخص أو أول حرف من اسمه. `PostCard.jsx` بيرسم بوست واحد. الصفحة `FeedPage.jsx` بتجمع كذا component مع بعض.

## Props و State

الـ props بيانات الـ component بياخدها من اللي بيناديه. في `PostCard.jsx`، الـ `post` prop هو البوست اللي هيتعرض، و`onChanged` function بتحدث القائمة بعد تعديل أو حذف.

الـ state بيانات بتتغير جوه الـ component. في `PostComposer.jsx`، `body` هو النص اللي المستخدم بيكتبه، و`busy` بيقول لنا هل الطلب لسه شغال. لما الـ state يتغير، React بيرسم الجزء المتأثر تاني.

## useState و useEffect

`useState` موجود في `PostComposer.jsx` عشان النص والصورة المختارة، وفي `AuthContext.jsx` عشان المستخدم والتوكن. `useEffect` في `AuthContext.jsx` بيجيب بيانات المستخدم بعد فتح التطبيق لو فيه توكن محفوظ. كمان `CommentSection.jsx` بيستخدمه عشان يجيب التعليقات لما رقم البوست يتغير.

## map و filter

`map` بتحول كل عنصر في array لعنصر واجهة. شوفي `posts.map(...)` في `FeedPage.jsx` و`comments.map(...)` في `CommentSection.jsx`. `filter` بتعمل array جديدة فيها العناصر اللي ماشية مع شرط. تقدري تتدربي عليها بنفسك، مثلاً `posts.filter(post => post.user?._id === user?._id)`، لكن صفحة البروفايل هنا بتطلب بوستات المستخدم من الـ API مباشرة.

## API و async/await

`src/api/client.js` بيعمل نسخة Axios واحدة ويضيف `Authorization: Bearer ...` تلقائيًا لو فيه توكن. `src/api/services.js` فيه الطلبات الحقيقية: `GET` للقراءة، `POST` للإنشاء، `PUT` للتعديل، و`DELETE` للحذف. كلمة `await` بتخلي الكود يستنى رد السيرفر قبل ما يكمل. الـ `try/catch` في `PostComposer.jsx` بيعرض رسالة نجاح أو خطأ حسب النتيجة. `src/api/errors.js` بيحوّل حالة الخطأ لرسالة ثابتة وآمنة، عشان نص الرد من السيرفر ممكن يحتوي على كلمة سر أو توكن. تقدري تشوفي الاختبار في `tests/errorMessages.test.js`.

## Authentication

`AuthPage.jsx` فيه فورم التسجيل والدخول. React Hook Form ماسك قيم الحقول، وZod بيتأكد إن البيانات صحيحة قبل الإرسال. `AuthContext.jsx` بيحفظ التوكن بعد النجاح، ويجيب بيانات الحساب الحقيقية من `/users/profile-data`. `Protected` في `App.jsx` بيحول أي مستخدم مش مسجل دخول لصفحة الدخول. عند `logout` التوكن بيتشال.

## CRUD

CRUD معناها Create, Read, Update, Delete.

- **Posts:** `PostComposer.jsx` بيعمل create/update. `FeedPage.jsx` بيقرأ. `PostCard.jsx` بيحذف.
- **Comments:** `CommentSection.jsx` بيقرأ، يضيف، يعدل، ويحذف.
- الطلبات كلها موجودة في `src/api/services.js`. أزرار التعديل والحذف بتظهر لصاحب المحتوى بس، والسيرفر لازم يتحقق من الصلاحية كمان.

## React Router

`src/App.jsx` بيعرف الصفحات والـ URLs. `Layout.jsx` فيه روابط التنقل، و`PostDetailPage.jsx` بياخد رقم البوست من URL باستخدام `useParams`. `Navigate` بيحول المستخدم لصفحة الدخول لو مش معاه توكن.

## ترتيب مناسب لإعادة البناء

1. اعملي مشروع Vite وركبي المكتبات.
2. اعملي `client.js` وطلبات التسجيل والدخول.
3. اعملي `AuthContext.jsx` والصفحات المحمية.
4. اعرضي الـ feed باستخدام `map`.
5. ضيفي إنشاء وتعديل وحذف البوستات.
6. ضيفي صفحة التفاصيل والتعليقات.
7. كملي البروفايل، تغيير كلمة السر، والتصميم المتجاوب.

كل مرة اختبري feature واحدة من المتصفح قبل ما تروحي للي بعدها.
