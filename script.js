document.addEventListener("DOMContentLoaded", () => {

  const categories = {
    Misc: ["Books", "Movies", "Games", "Apps", "Music"],
    Food: ["Pizza", "Burgers", "Sushi", "Salad", "Desserts"],
    People: ["Alice", "Bob", "Charlie", "Diana", "Eve"]
  };

  let selectedItem = "";

  const setScreen = id => {
    document.querySelectorAll(".screen").forEach(s=>s.style.display="none");
    document.getElementById(id).style.display="block";
  };

  const setStars = rating => {
    const color = currentCategoryColor();
    for(let i=1;i<=5;i++){
      document.getElementById(`star${i}`).style.color = i<=rating ? color : "gray";
    }
    document.getElementById("statusLabel").innerText = rating ? `You rated: ${rating} star${rating>1?"s":""}` : "Rate it!";
  };

  const getRating = () => {
    const match = document.getElementById("statusLabel").innerText.match(/You rated: (\d)/);
    return match ? parseInt(match[1]) : 0;
  };

  const currentCategoryColor = () => {
    const cat = document.getElementById("category").value;
    if(cat==="Misc") return "#4b6cb7";
    if(cat==="Food") return "#ff6b6b";
    if(cat==="People") return "#ffa500";
    return "gray";
  };

  // Navigation
  const nav = { start:"StartaReview", HomeFromMain:"home", Info:"Information", button1:"home" };
  Object.entries(nav).forEach(([btn, screen]) => {
    document.getElementById(btn)?.addEventListener("click", ()=>setScreen(screen));
  });

  // Stars
  for(let i=1;i<=5;i++){
    const star = document.getElementById(`star${i}`);
    star.addEventListener("click", ()=>setStars(i));
    star.addEventListener("mouseover", ()=>star.style.color="orange");
    star.addEventListener("mouseout", ()=>setStars(getRating()));
  }
  document.getElementById("ClearReviewStars")?.addEventListener("click", ()=>setStars(0));

  // Reviews
  const reviews = { Misc:{}, Food:{}, People:{} };
  Object.keys(reviews).forEach(cat => categories[cat].forEach(item => reviews[cat][item] = []));

  const categorySelect = document.getElementById("category");
  const itemSelect = document.getElementById("itemSelect");

  // Update item dropdown when category changes
  categorySelect.addEventListener("change", () => {
    const cat = categorySelect.value;
    selectedItem = "";
    itemSelect.innerHTML = '<option value="">Select Item</option>';
    if(cat){
      categories[cat].forEach(it => {
        const opt = document.createElement("option");
        opt.value = it;
        opt.innerText = it;
        itemSelect.appendChild(opt);
      });
    }
    displayReviews();
  });

  // Track selected item
  itemSelect.addEventListener("change", () => {
    selectedItem = itemSelect.value;
    displayReviews();
  });

  // Submit review
  document.getElementById("submitbutn").addEventListener("click", () => {
    const text = document.getElementById("inputBox").value.trim();
    const rating = getRating();
    const category = categorySelect.value;

    if(!category || !selectedItem || !text || rating===0){
      document.getElementById("statusLabel").innerText = "Select category, item, write review, and rate!";
      return;
    }

    reviews[category][selectedItem].push({text,rating});
    document.getElementById("inputBox").value = "";
    setStars(0);
    displayReviews();
  });

  // Display reviews
  function displayReviews(){
    const cat = categorySelect.value;
    const container = document.getElementById("reviewResults");
    container.innerHTML = "";
    document.getElementById("selectedReviewComment").innerText = "";
    if(!cat || !selectedItem) return;

    reviews[cat][selectedItem].forEach(r => {
      const p = document.createElement("p");
      p.classList.add("reviewItem", cat);
      p.innerHTML = "★".repeat(r.rating) + "☆".repeat(5-r.rating);
      p.addEventListener("click", ()=>{
        const comment = document.getElementById("selectedReviewComment");
        comment.innerText = r.text;
        comment.style.color = currentCategoryColor();
      });
      container.appendChild(p);
    });
  }

});
