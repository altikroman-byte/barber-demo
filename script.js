const SERVICES_DATA = [
    { name: "Мужская стрижка", desc: "Мытьё головы, стрижка ножницами и машинкой, укладка", price: "30 BYN", cat: "hair" },
    { name: "Стрижка машинкой (Fade)", desc: "Плавный переход с нуля, окантовка шейвером", price: "25 BYN", cat: "hair" },
    { name: "Моделирование бороды", desc: "Форма, распаривание горячим полотенцем, масло", price: "22 BYN", cat: "beard" },
    { name: "Королевское бритьё", desc: "Опасная бритва, компрессы и успокаивающий бальзам", price: "25 BYN", cat: "beard" },
    { name: "Комплекс: Стрижка + Борода", desc: "Полный порядок за один визит по выгодной цене", price: "45 BYN", cat: "combo" },
    { name: "Отец + Сын", desc: "Две стрижки в одно время (для сына до 12 лет)", price: "50 BYN", cat: "combo" }
];

function renderServices(filter = 'all') {
    const container = document.getElementById('servicesList');
    const list = filter === 'all' ? SERVICES_DATA : SERVICES_DATA.filter(s => s.cat === filter);

    container.innerHTML = list.map(s => `
        <div class="service-item" onclick="quickSelectService('${s.name} (${s.price})')">
            <div class="service-info">
                <h4>${s.name}</h4>
                <p>${s.desc}</p>
            </div>
            <div class="service-price">${s.price}</div>
        </div>
    `).join('');
}

function filterServices(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderServices(cat);
}

renderServices();

function quickSelectService(serviceText) {
    const input = document.getElementById('clientService');
    input.value = serviceText;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function selectMaster(masterText) {
    const input = document.getElementById('clientMaster');
    input.value = masterText;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

const TG_BOT_TOKEN = "DEMO_MODE";
const TG_CHAT_ID = "DEMO_MODE";

document.getElementById('barberForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('clientName').value.trim();
    const service = document.getElementById('clientService').value.trim();
    const master = document.getElementById('clientMaster').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const statusEl = document.getElementById('bookStatus');
    const btn = document.getElementById('bookBtn');

    btn.disabled = true;
    btn.textContent = "Отправка...";

    if (TG_BOT_TOKEN === "DEMO_MODE") {
        setTimeout(() => {
            statusEl.style.color = "#4ade80";
            statusEl.textContent = `${name}, заявка принята. Администратор скоро свяжется с вами.`;
            document.getElementById('barberForm').reset();
            btn.disabled = false;
            btn.textContent = "Подтвердить запись";
        }, 500);
        return;
    }

    const text = `Новая запись в ЦЕХ:\nИмя: ${name}\nУслуга: ${service}\nМастер/время: ${master}\nКонтакт: ${phone}`;
    const host = ["api", "telegram", "org"].join(".");

    try {
        const res = await fetch(`https://${host}/bot${TG_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: TG_CHAT_ID, text: text })
        });
        if (res.ok) {
            statusEl.style.color = "#4ade80";
            statusEl.textContent = "Вы записаны. Ждём вас в ЦЕХ.";
            document.getElementById('barberForm').reset();
        } else {
            throw new Error();
        }
    } catch {
        statusEl.style.color = "#f87171";
        statusEl.textContent = "Ошибка отправки. Позвоните нам по телефону.";
    } finally {
        btn.disabled = false;
        btn.textContent = "Подтвердить запись";
    }
});
