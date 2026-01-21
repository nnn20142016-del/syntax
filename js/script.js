// ============================================
// موقع مادة Syntax - سكريبت JavaScript محسّن
// ============================================

// بيانات الوحدات والدروس والفيديوهات
const coursesData = {
  lessons: [
    {
      id: 1,
      title: "مقدمة إلى النحو",
      description: "تعريف النحو والفئات النحوية الأساسية",
      pages: "1-5",
      content: `
        <h3>ما هو النحو؟</h3>
        <p>النحو هو دراسة البنية الداخلية للجمل واللغة. يتعامل النحو مع كيفية ترتيب الكلمات والعبارات لتشكيل جمل صحيحة ومعنى واضح.</p>
        
        <h3>الفئات النحوية الأساسية</h3>
        <ul>
          <li>الأسماء (Nouns)</li>
          <li>الأفعال (Verbs)</li>
          <li>الصفات (Adjectives)</li>
          <li>الحروف (Prepositions)</li>
          <li>الضمائر (Pronouns)</li>
        </ul>
      `,
      videos: [
        { title: "مقدمة عن النحو الإنجليزي", youtubeId: "dQw4w9WgXcQ", channel: "قناة تعليم اللغة", duration: "18:45" },
        { title: "الفئات النحوية الأساسية", youtubeId: "dQw4w9WgXcQ", channel: "أكاديمية اللغة", duration: "22:15" }
      ],
      pdf: "lesson-1-intro.pdf"
    },
    {
      id: 2,
      title: "المكونات واختبارها",
      description: "دراسة المكونات والطرق المختلفة لاختبارها",
      pages: "6-12",
      content: `
        <h3>ما هي المكونات؟</h3>
        <p>المكونات هي الوحدات الأساسية التي تشكل الجملة. يمكن اختبار المكونات من خلال عدة طرق.</p>
        
        <h3>طرق اختبار المكونات</h3>
        <ul>
          <li><strong>الاستبدال (Substitution):</strong> استبدال المكون بضمير</li>
          <li><strong>الاستفهام (Interrogation):</strong> طرح سؤال عن المكون</li>
          <li><strong>الحركة (Movement):</strong> نقل المكون إلى موضع آخر</li>
          <li><strong>التحويل للمبني للمجهول (Passivisation):</strong> تحويل الجملة</li>
        </ul>
      `,
      videos: [
        { title: "اختبار المكونات النحوية", youtubeId: "dQw4w9WgXcQ", channel: "معهد اللغة", duration: "19:20" },
        { title: "طرق تحليل الجملة", youtubeId: "dQw4w9WgXcQ", channel: "قناة التعليم", duration: "25:30" }
      ],
      pdf: "lesson-2-constituents.pdf"
    },
    {
      id: 3,
      title: "العبارات الاسمية",
      description: "دراسة تفصيلية للعبارات الاسمية وعناصرها",
      pages: "13-18",
      content: `
        <h3>العبارة الاسمية</h3>
        <p>العبارة الاسمية تتكون من اسم رئيسي (Head) وقد يكون لها عناصر سابقة ولاحقة.</p>
        
        <h3>عناصر العبارة الاسمية</h3>
        <ul>
          <li><strong>العناصر السابقة:</strong> المحددات والصفات</li>
          <li><strong>الاسم الرئيسي:</strong> النواة</li>
          <li><strong>العناصر اللاحقة:</strong> الجمل والعبارات الجرية</li>
        </ul>
      `,
      videos: [
        { title: "العبارات الاسمية في الإنجليزية", youtubeId: "dQw4w9WgXcQ", channel: "أكاديمية اللغة", duration: "15:30" },
        { title: "المحددات والصفات", youtubeId: "dQw4w9WgXcQ", channel: "قناة التعليم المتقدم", duration: "20:00" }
      ],
      pdf: "lesson-3-noun-phrases.pdf"
    },
    {
      id: 4,
      title: "العبارات الفعلية",
      description: "دراسة العبارات الفعلية وعناصرها المختلفة",
      pages: "19-24",
      content: `
        <h3>العبارة الفعلية</h3>
        <p>العبارة الفعلية تتكون من فعل رئيسي وقد يكون لها عناصر سابقة ولاحقة.</p>
        
        <h3>عناصر العبارة الفعلية</h3>
        <ul>
          <li><strong>العناصر السابقة:</strong> الزمن والمساعدات والجوانب</li>
          <li><strong>الفعل الرئيسي:</strong> النواة</li>
          <li><strong>العناصر اللاحقة:</strong> المفاعيل والمتممات</li>
        </ul>
      `,
      videos: [
        { title: "العبارات الفعلية والمساعدات", youtubeId: "dQw4w9WgXcQ", channel: "معهد اللغة", duration: "14:00" },
        { title: "الأزمنة والجوانب", youtubeId: "dQw4w9WgXcQ", channel: "قناة اللغة الإنجليزية", duration: "20:00" }
      ],
      pdf: "lesson-4-verb-phrases.pdf"
    },
    {
      id: 5,
      title: "الأفعال المتعدية واللازمة",
      description: "التمييز بين الأفعال المتعدية واللازمة",
      pages: "25-28",
      content: `
        <h3>الأفعال المتعدية</h3>
        <p>الأفعال المتعدية تحتاج إلى مفعول به لإكمال معناها.</p>
        <p><strong>مثال:</strong> She ate an apple</p>
        
        <h3>الأفعال اللازمة</h3>
        <p>الأفعال اللازمة لا تحتاج إلى مفعول به.</p>
        <p><strong>مثال:</strong> She slept</p>
      `,
      videos: [
        { title: "الأفعال المتعدية واللازمة", youtubeId: "dQw4w9WgXcQ", channel: "أكاديمية اللغة", duration: "16:45" },
        { title: "أنواع الأفعال والمفاعيل", youtubeId: "dQw4w9WgXcQ", channel: "قناة التعليم", duration: "18:30" }
      ],
      pdf: "lesson-5-verb-types.pdf"
    },
    {
      id: 6,
      title: "الجمل البسيطة والمركبة",
      description: "دراسة الجمل البسيطة والمركبة والعطف والتبعية",
      pages: "29-34",
      content: `
        <h3>الجمل البسيطة</h3>
        <p>الجملة البسيطة تحتوي على فعل واحد فقط.</p>
        <p><strong>مثال:</strong> She walks to school</p>
        
        <h3>الجمل المركبة</h3>
        <p>الجملة المركبة تحتوي على أكثر من فعل واحد.</p>
        
        <h3>أنواع الربط</h3>
        <ul>
          <li><strong>العطف (Coordination):</strong> ربط جملتين متساويتين</li>
          <li><strong>التبعية (Subordination):</strong> ربط جملة تابعة بجملة رئيسية</li>
        </ul>
      `,
      videos: [
        { title: "الجمل البسيطة والمركبة", youtubeId: "dQw4w9WgXcQ", channel: "معهد اللغة", duration: "20:00" },
        { title: "العطف والتبعية", youtubeId: "dQw4w9WgXcQ", channel: "قناة التعليم المتقدم", duration: "22:15" }
      ],
      pdf: "lesson-6-sentences.pdf"
    }
  ]
};

// ============================================
// دالة تحميل الدروس على الصفحة الرئيسية
// ============================================

function loadLessons() {
  const lessonsContainer = document.querySelector('.lessons-grid');
  
  if (!lessonsContainer) return;
  
  lessonsContainer.innerHTML = coursesData.lessons.map(lesson => `
    <div class="lesson-card fade-in" onclick="goToLesson(${lesson.id})">
      <div class="lesson-number">${lesson.id}</div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <p class="lesson-pages">📄 الصفحات: ${lesson.pages}</p>
      <button class="btn btn-secondary btn-small">اقرأ المزيد →</button>
    </div>
  `).join('');
}

// ============================================
// دالة الانتقال إلى درس محدد
// ============================================

function goToLesson(lessonId) {
  const lesson = coursesData.lessons.find(l => l.id === lessonId);
  
  if (!lesson) {
    alert('عذراً، الدرس غير موجود');
    return;
  }
  
  // حفظ الدرس الحالي في localStorage
  localStorage.setItem('currentLessonId', lessonId);
  
  // الانتقال إلى صفحة الدرس
  window.location.href = `lesson.html?id=${lesson.id}`;
}

// ============================================
// دالة تحميل محتوى الدرس
// ============================================

function loadLessonContent() {
  const urlParams = new URLSearchParams(window.location.search);
  const lessonId = parseInt(urlParams.get('id'));
  
  // إذا لم يكن هناك معرّف، استخدم الأول
  const actualLessonId = lessonId || 1;
  
  const lesson = coursesData.lessons.find(l => l.id === actualLessonId);
  
  if (!lesson) {
    document.body.innerHTML = '<div style="text-align: center; padding: 2rem; background-color: var(--bg-dark); color: var(--text-primary); min-height: 100vh; display: flex; align-items: center; justify-content: center;"><div><h2>الدرس غير موجود</h2><p><a href="index.html">العودة إلى الصفحة الرئيسية</a></p></div></div>';
    return;
  }
  
  // تحديث العنوان
  document.title = lesson.title + ' - مادة Syntax';
  const lessonTitle = document.querySelector('.lesson-title');
  if (lessonTitle) {
    lessonTitle.textContent = lesson.title;
  }
  
  // تحديث المحتوى
  const lessonContent = document.querySelector('.lesson-content');
  if (lessonContent) {
    lessonContent.innerHTML = lesson.content;
  }
  
  // تحميل الفيديوهات
  const videosContainer = document.querySelector('.lesson-videos');
  if (videosContainer && lesson.videos) {
    videosContainer.innerHTML = lesson.videos.map((video, index) => `
      <div class="video-card fade-in" style="animation-delay: ${index * 0.1}s">
        <div class="video-thumbnail" onclick="openVideo('${video.youtubeId}')">
          ▶
        </div>
        <div class="video-content">
          <h4>${video.title}</h4>
          <p><strong>القناة:</strong> ${video.channel}</p>
          <p><strong>المدة:</strong> ${video.duration}</p>
          <a href="https://www.youtube.com/watch?v=${video.youtubeId}" target="_blank" class="video-link">
            شاهد على YouTube ↗
          </a>
        </div>
      </div>
    `).join('');
  }
  
  // تحديث رابط تحميل PDF
  const pdfLink = document.querySelector('.pdf-download');
  if (pdfLink && lesson.pdf) {
    pdfLink.href = `pdfs/${lesson.pdf}`;
    pdfLink.textContent = `📥 تحميل ملخص الدرس (${lesson.pdf})`;
  }
}

// ============================================
// دالة فتح الفيديو
// ============================================

function openVideo(youtubeId) {
  window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank');
}

// ============================================
// دالة البحث
// ============================================

function searchContent(query) {
  const results = [];
  
  coursesData.lessons.forEach(lesson => {
    if (lesson.title.toLowerCase().includes(query.toLowerCase()) || 
        lesson.description.toLowerCase().includes(query.toLowerCase())) {
      results.push({
        type: 'درس',
        title: lesson.title,
        description: lesson.description,
        id: lesson.id
      });
    }
  });
  
  return results;
}

// ============================================
// دالة عرض نتائج البحث
// ============================================

function displaySearchResults(results) {
  const resultsContainer = document.querySelector('.search-results');
  
  if (!resultsContainer) return;
  
  if (results.length === 0) {
    resultsContainer.innerHTML = '<p style="text-align: center; color: var(--text-tertiary);">لم يتم العثور على نتائج</p>';
    return;
  }
  
  resultsContainer.innerHTML = results.map(result => `
    <div style="background-color: var(--bg-secondary); padding: var(--spacing-md); border-radius: 6px; margin-bottom: var(--spacing-md); border-right: 3px solid var(--accent-primary); cursor: pointer;" onclick="goToLesson(${result.id})">
      <h4 style="color: var(--accent-primary); margin-bottom: var(--spacing-sm);">${result.title}</h4>
      <p style="color: var(--text-secondary); font-size: 0.9rem;">${result.description}</p>
      <span style="color: var(--accent-tertiary); font-size: 0.85rem;">نوع: ${result.type}</span>
    </div>
  `).join('');
}

// ============================================
// دالة البحث الحي
// ============================================

function handleSearch(event) {
  const query = event.target.value.trim();
  
  if (query.length < 1) {
    const resultsContainer = document.querySelector('.search-results');
    if (resultsContainer) {
      resultsContainer.innerHTML = '';
    }
    return;
  }
  
  const results = searchContent(query);
  displaySearchResults(results);
}

// ============================================
// دالة التمرير السلس
// ============================================

function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// ============================================
// دالة الرجوع للصفحة السابقة
// ============================================

function goBack() {
  window.history.back();
}

// ============================================
// تهيئة الصفحة عند التحميل
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // تحميل الدروس على الصفحة الرئيسية
  loadLessons();
  
  // تحميل محتوى الدرس على صفحة الدرس
  loadLessonContent();
  
  // إضافة مستمع للبحث
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // إضافة تأثيرات الحركة
  addScrollAnimations();
});

// ============================================
// تأثيرات الحركة عند التمرير
// ============================================

function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.lesson-card, .video-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ============================================
// دالة الطباعة
// ============================================

function printPage() {
  window.print();
}
