const questContainer = document.getElementById("quest-container");

async function renderQuests(data) {

    questContainer.innerHTML = "";

    data.forEach(quest => {

        const card = document.createElement("div");

        card.className =
            "group bg-gradient-to-br from-quest-surface to-quest-surfaceLight border border-quest-surfaceLight rounded-xl p-5 md:p-6 hover:border-quest-accent/30 transition-all duration-300 hover:-translate-y-1";

        card.innerHTML = `
        
        <div class="flex items-center justify-between mb-4 flex-wrap gap-2">

            <div class="flex items-center gap-2 flex-wrap">

                <span class="px-3 py-1 rounded-full text-xs font-medium border bg-rose-500/20 text-rose-400 border-rose-500/30">
                    ${quest.difficulty}
                </span>

                <span class="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-rose-500/20 text-rose-400 border border-rose-500/30">
                    <i class="ri-alarm-warning-line"></i>
                    ${quest.type}
                </span>

            </div>

            <span class="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-400">
                <i class="ri-edit-line text-xs"></i>
                ${quest.category}
            </span>

        </div>

        <h3 class="font-cinzel font-bold text-base md:text-lg text-quest-text mb-2 line-clamp-2">
            ${quest.title}
        </h3>

        <div class="flex items-center gap-2 mb-3">

            <img 
                class="w-7 h-7 rounded-full object-cover border border-quest-accent/20"
                src="${quest.image}"
            />

            <span class="text-quest-textMuted text-xs">
                ${quest.author}
            </span>

        </div>

        <p class="text-quest-textMuted text-sm leading-relaxed mb-4 line-clamp-2">
            ${quest.description}
        </p>

        <div class="flex flex-wrap gap-1.5 mb-4">

            ${quest.tags.map(tag => `
                <span class="px-2 py-0.5 rounded-full bg-quest-surfaceLight/50 text-quest-textMuted text-xs border border-quest-surfaceLight">
                    ${tag}
                </span>
            `).join("")}

        </div>

        <div class="flex items-center gap-4 mb-4 pb-4 border-b border-quest-surfaceLight">

            <div class="flex items-center gap-1.5">
                <i class="ri-coin-line text-quest-accent"></i>

                <span class="font-cinzel font-bold text-lg text-quest-accent">
                    ₱${quest.budget.toLocaleString()}
                </span>
            </div>

            <div class="flex items-center gap-1.5">
                <i class="ri-star-line text-quest-accent"></i>

                <span class="text-quest-textMuted text-sm">
                    +${quest.xp} XP
                </span>
            </div>

            <div class="flex items-center gap-1.5">
                <i class="ri-user-line text-quest-textMuted"></i>

                <span class="text-quest-textMuted text-xs">
                    ${quest.applicants} applicants
                </span>
            </div>

        </div>
        `;

        questContainer.appendChild(card);

    });

}

renderQuests(quests);