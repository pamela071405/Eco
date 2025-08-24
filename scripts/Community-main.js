window.addEventListener('DOMContentLoaded', async () => {
    console.log('Community-main.js loaded');

    const grid = document.querySelector('.activity-grid');

    function formatDate(dateStr) {
        if (!dateStr) return 'TBD';
        return dateStr.slice(0, 10);
    }

    try {
        const response = await fetch('http://localhost:3000/activities');
        if (!response.ok) throw new Error('Failed to fetch activities');
        const activities = await response.json();

        if (activities.length === 0) {
            grid.innerHTML = '<div class="no-activity">No activities found.</div>';
            return;
        }

        grid.innerHTML = '';

        activities.forEach(activity => {
            console.log('Activity ID:', activity.id, 'Title:', activity.title);

            const posterUrl = activity.poster && activity.poster.trim() !== ''
                ? `http://localhost:3000${activity.poster.replace(/\\/g, '/')}`
                : 'http://localhost:3000/uploads/default.jpg';

            // 改用 activity_type
            const type = activity.activity_type || 'single';

            const startDate = formatDate(activity.start_date);
            const endDate = formatDate(activity.end_date);

            let dateDisplay = '';
            if (type === 'single') {
                dateDisplay = startDate;
            } else if (type === 'range') {
                dateDisplay = `${startDate} - ${endDate}`;
            } else {
                dateDisplay = startDate;
            }

            // quota 有時是字串，轉成數字
            const quota = Number(activity.quota) || 100;

            // 判斷是否已結束
            let statusText = 'Continuing';
            const today = new Date().toISOString().slice(0, 10);
            if (type === 'range') {
                if (activity.end_date && activity.end_date.slice(0,10) < today) {
                    statusText = 'Finished';
                }
            } else if (type === 'single') {
                if (activity.start_date && activity.start_date.slice(0,10) < today) {
                    statusText = 'Finished';
                }
            }

            const card = document.createElement('div');
            card.className = 'activity-card';
            card.innerHTML = `
                <div class="status-badge">${statusText}</div>
                <div class="activity-content">
                    <div class="activity-poster" style="background-image: url('${posterUrl}')"></div>
                </div>
                <div class="activity-info">
                    <h3 class="activity-title">${activity.title}</h3>
                    <p class="activity-quota">Quota: ${quota}</p>
                    <p class="activity-date">${dateDisplay}</p>
                    <button class="btn-More" data-id="${activity.id}">More</button>
                </div>
            `;

            grid.appendChild(card);
        });

        grid.querySelectorAll('.btn-More').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                console.log('id:', id);
                window.location.href = `Community-more.html?id=${id}`;
            });
        });

    } catch (err) {
        console.error('❌ 無法載入活動:', err);
        grid.innerHTML = '<div class="no-activity">Failed to load activities.</div>';
    }
});

document.getElementById('searchBox').addEventListener('input', function () {
    const keyword = this.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.activity-card');

    let anyMatch = false;
    cards.forEach(card => {
        const titleElement = card.querySelector('.activity-title');
        const title = titleElement ? titleElement.textContent.toLowerCase() : '';

        if (title.includes(keyword)) {
            card.style.display = 'block';
            anyMatch = true;
        } else {
            card.style.display = 'none';
        }
    });

    const noResult = document.getElementById('no-result');
    if (noResult) {
        noResult.style.display = anyMatch ? 'none' : 'block';
    }
});
