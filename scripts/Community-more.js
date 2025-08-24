window.addEventListener('DOMContentLoaded', async () => {
  // 解析網址參數
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  console.log('Read id from URL:', id);

  if (!id) {
    document.querySelector('.activity-detail').innerHTML = '<p>No activity ID provided.</p>';
    return;
  }

  try {
    // 請求活動詳情 API（假設路徑類似）
    const response = await fetch(`http://localhost:3000/activities/${id}`);
    if (!response.ok) throw new Error('Failed to fetch activity details');
    const activity = await response.json();

    // 組合 HTML 來顯示詳情
    const posterUrl = activity.poster && activity.poster.trim() !== '' 
        ? `http://localhost:3000${activity.poster.replace(/\\/g, '/')}` 
        : 'http://localhost:3000/uploads/default.jpg';

    const posterHtml=`
      <img src="${posterUrl}" alt="${activity.title}"></img>';
      `

    const detailHtml = `
      <h2>${activity.title}</h2>
      <p>Quota: ${activity.quota || 'N/A'}</p>
      <p>Start: ${activity.time ? activity.time.slice(0,10) : 'N/A'}</p>
      <p>End: ${activity.endDate ? activity.endDate.slice(0,10) : 'N/A'}</p>
      <p>Description: ${activity.description || 'No description available.'}</p>
    `;

    document.querySelector('.poster-container').innerHTML = posterHtml;
    document.querySelector('.activity-detail').innerHTML = detailHtml;


  } catch (error) {
    console.error(error);
    document.querySelector('.activity-detail').innerHTML = '<p>Failed to load activity details.</p>';
  }
});

document.addEventListener("DOMContentLoaded", function () {
    const signInBtn = document.getElementById("sign-in");
    signInBtn.addEventListener("click", function () {
        alert("報名成功！");
    });
});
