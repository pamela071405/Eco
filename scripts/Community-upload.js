// 綁定提交按鈕事件
document.getElementById('btn_submit').addEventListener('click', async () => {
    const form = document.getElementById('uploadForm');
    const formData = new FormData(form);

    // 補充textarea的描述
    const description = document.getElementById('upload_description').value;
    formData.set('info', description);

    // 前端簡單檢查：必填項目
    const activityTitle = formData.get('activityTitle').trim();
    const activityType = formData.get('activityType');
    const activityDate = formData.get('activityDate');
    const startDate = formData.get('startDate');
    const endDate = formData.get('endDate');
    const posterFile = formData.get('poster');

    if (!activityTitle) {
        alert('請輸入活動標題');
        return;
    }
    if (activityType === 'single' && !activityDate) {
        alert('請選擇單日活動日期');
        return;
    }
    if (activityType === 'range' && (!startDate || !endDate)) {
        alert('請選擇多日活動的開始及結束日期');
        return;
    }
    if (!posterFile || posterFile.size === 0) {
        alert('請選擇活動海報圖片');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/upload', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('網絡響應異常');

        // 成功跳轉
        alert("活動上傳成功！");
        window.location.href = 'Community-main.html';

    } catch (error) {
        console.error('❌ 發生錯誤:', error);
        alert('❌ 活動上傳失敗，請稍後再試');
    }
});

// 活動類型切換
document.getElementById('activityType').addEventListener('change', function () {
    const type = this.value;
    const singleWrapper = document.getElementById('single-day-wrapper');
    const rangeWrapper = document.getElementById('range-day-wrapper');

    if (type === 'single') {
        singleWrapper.style.display = 'block';
        rangeWrapper.style.display = 'none';

        // 清空多日活動日期欄
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
    } else {
        singleWrapper.style.display = 'none';
        rangeWrapper.style.display = 'block';

        // 清空單日活動日期欄
        document.getElementById('activityDate').value = '';
    }
});

// 選擇圖片時，更新label顯示檔名
document.getElementById('poster').addEventListener('change', function () {
    const fileName = this.files.length > 0 ? this.files[0].name : 'Choose Poster';
    document.getElementById('poster_text').textContent = fileName;
});
