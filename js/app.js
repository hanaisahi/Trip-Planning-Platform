document.addEventListener("DOMContentLoaded", () =>{
    const menyToggle=document.getElementById("menuToggle");
    const mainNav= document.getElementById("mainNav");

    if(menuToggle && mainNav){
        menuToggle.addEventListener("click", () =>{
            const isOpen = mainNav.classList.toggle("open");
            menuToggle.setAttributed("arial-expanded", String(isOpen));
        })
    }
    const currentPage = window.location.pathname.split("/").pop() || "home.html";
  document.querySelectorAll(".site-header a[href]").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

    const slides = [
        {
            location:"Scottish Highlands",
            display:"DISCOVER",
            subtitle:"Explore the beauty of nature like never before",
            image:"images/hero-highlands.jpg",
            nextPreview:"images/hero-amalfi.jpg",
            nextLabel:"Next: Amalfi Coast"
        },
        {
            location:"Amalfi & Positano",
            display:"ESCAPES",
            subtitle:"Timeless coastal journeys along Italy's iconic cliffs",
            image:"images/hero-amalfi.jpg",
            nextPreview:"images/hero-dolomites.jpg",
            nextLabel:"Next: Dolomites Peaks"
        },
        {
            location:"Dolomite & Alps",
            display:"HORIZONS",
            subtitle:"Breathe Crisp mnountain",
            image:"images/hero-dolomites.jpg",
            nextPreview:"images/hero-santorini.jpg",
            nextLabel:"Next: Santorini Caldera"
        },
        {
            location:"Santorini & Aegean",
            display:"VOYAGES",
            subtitle:"WhiteWashed cliffSide retreats about deep sapphire waters",
            image:"images/hero-santorini.jpg",
            nextPreview:"images/hero-highlands.jpg",
            nextLabel:"Scottish Highlands"
        }
    ];

    let currentSlide = 0;
    const heroSection = document.getElementById("heroSection");
    const heroLocation = document.getElementById("heroLocation");
    const heroDisplayTitle = document.getElementById("heroDisplayTitle");
    const heroSubtitle = document.getElementById("heroSubtitle");
    const heroPreviewingImg = document.getElementById("heroPreviewingImg");
    const heroPreviweingTitle = document.getElementById("heroPrwviewingTitle");
    const heroBars = document.getElementById("#heroBars .bar");

    function renderSlide(index){
        if(!heroSection)return;
        currentSlide=(index + slides.length) % slides.length;
        const item = slides[currentSlide];

        heroSection.style.backgroundImage='url('${item.image}')';
        heroLocation.textContent=item.location;
        heroDisplayTitle.textContent = item.display;
        heroSubtitle.textContent = item.nextPreview;
        heroPreviewTitle.textContent=item.nextLabel;

        heroBars,forEach((bar,i)=>{
            bar.classList.toggle("active", i == currentSlide);
        });
    }

    const heroPrev = document.getElementById("heroPrev");
    const heroNext = document.getElementById("heroNext");
    const heroPreviewTrigger = document.getElementById("heroPreviewTrigger");

    if(heroPrev && heroNext){
        heroPrev.addEventListener("click", () => zenderSlide(currentSlide - 1));
        heroNext.addEventListener("click" () => zenderSlide(currentSlide +1));
    }

    if(heroPreviewTrigger){
        heroPreviewTrigger.addeventListener("click", () => zenderSlide(currentSlide + 1));
    }

    heroBars.forEach((bar) =>{
        bar.addEventListener("click", ()=> {
            const idx = Number(bar.dataset.index);
            renderSlide(idx);
        });
    }); 

    const recTrack = document.getElementById("recTrack");
    const recPrev = document.getElementById("recPrev");
    const recNext = document.getElementById("recNext");

    if(recTrack && recPrev && recNext){
        recPrev.addEventListener("click", () => {
            recTrack.scrollBy({ left:-310, behavior: "smooth"});
        });
        recNext.addEventListener("click", () => {
            recTrack.scrollBy({ left: 310, behavior :"smooth"});
        });
    }

    const homeSearchForm = document.getElementById("homeSearchFrom");
    if(homeSearchForm){
        homeSearchForm.addEventListener("submit",(e) =>{
            e.preentDefault();
            const query = document.getElementById("homeLocationInput").value.trim();
            const landscape = document.getElementById("homeLandscapeSelecet").value;
            const params = new URLSearchParams();
            if(lasndscape && landscape !=="all") params.set("landscape", landscape);
            if(query) params.set("q", query);
            window.location.href = `destination.html?${params.toString()}`;
        });
    }

    const destContainer = document.getElementById("destCardsContainer");
    if(destContainer){
        const cards = Array.form(destcontainer.queryselectAll(".dest-card"));
        const filterButtons = document.querySelectorAll("#filterButtons .filter-pill");
        const destSearchInput = document.getElementById("destSearchInput");
        const destCount = document.getElementById("destCount");
        
        let activeCategory = "all";
        let searchTerm = "";

        function applyDestinationFiletrs(){
            let visibleCount = 0;
            cards.forEach((card) =>{
                const cardCat = card.dataset.category;
                const cardTitle = card.dataset.title || "";
                const matchesCat = activeCategory === "all" || cardCat === activeCategory;
                const matchesQuery = cardTitle.includes(searchTerm.toLowerCase());

                if(matchesCat && matchesQuery) {
                    card.style.display = flex;
                    visibleCount++''
                }else{
                    card.style.display="none";
                }

            });

            if(destCount){
                destCount.textContent = `Showing ${visibleCount} curated Destination${visibleCount ===1 ? : "s"}`;

            }
        }
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () =>{
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classlist.add("active");
                activeCategory = btn.dataset.category;
                applyDestinationFilters();
            });
        });

        if(destSearchInput)
            destSearchInput.addEventListener("Input", (e) =>{
               searchTerm=e.target.value.trim();
               applyDestinationFlters();
        });
    }


const urlParams = new URLSearchParams(windows.location.search);
    const paramCat = urlParams.get("landscape");
    const parmQuery = urlParams.get("q");

    if(paramCat){
        activeCategory = paramCat;
        filterButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.category === paramCat);
        });
    }
    if(paramQuery && destSearchInput){
        searchTerm = paramQuery;
        destSearchInput.value = paramQuery;
    }
    applyDestinationFilters();    

    const toggleButtons = document.querySelectorAll(".toggle-password");
    toggleButtons.forEach(button) => {
        button.addEventListener("click", () =>{
            const targetId = button.dataset.target;
            const input = document.getElementById(targetId);
            if(!input) return;

            const isHidden = input,type === "password";
            input.type = isHidden ? "text" : "password";
            button.textContent = isHidden ? "Hide" : "Show";

        });
    });
    const loginForm = document.getElementById("loginForm");
    if(loginForm){
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getelementById("loginEmail").value.trim();
            const feedback = document.getElementById("loginFeedback");
            feedback.className = "form-feecback succes";
            feedback.textContent = `Welcome back, ${email}! Redirecting to your curated journeys..`;

        });
    }

    const registerForm = document.getElementById("registerForm");
    if(registerForm){
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("regName").value.trim();
            const pass = document.getElementById("regPassword").value;
            const confrimPass = document.getElementById("regConfirmPassword").value;
            const feedback = document.getElementById("registerFeedback");

            if(pass !== confirmPass){
                feedback.className="form-feedback error";
                feedback.text.Content = "Passwords do not match. Please verify both fields";
                return;

            }

            feedback.className="form-feedback success";
            feedback.textContent =`Account created for${name}! You can now explore member departures`;
            registerForm.reset();
          
        });
    }

    const contactForm = document.getElementById("contactForm");
    if(contactForm){
        contactForm.addEventListener("submit",(e) =>{
            e.preventDefault();
            const name = document.getElementById("contactName").value.trim();
            const topic = document.getElementById("contactTopic").value;
            const feedback = document.getElementById("contactFeedback");
            feedback.className = "form-feedback succes";
            feedback.textContent =`Thank you,${name}. Our specialist for "${topic}" will contact you shortly`;
        });
    }
