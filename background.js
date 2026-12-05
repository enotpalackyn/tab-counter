let updateTimer = null;

async function countTabs() {
    const tabs = await browser.tabs.query({});
    const count = tabs.length;

    console.log(count);

    let badgeText = String(count);

    if (count >= 1000) {
        badgeText = `${Math.floor(count / 1000)}k`;
    }

    await browser.action.setBadgeText({
        text: badgeText
    });

    await browser.action.setTitle({
        title: `Tab Counter: ${count} tabs`
    });
}

function scheduleUpdate() {
    clearTimeout(updateTimer);

    updateTimer = setTimeout(() => {
        countTabs();
    }, 100);
}

browser.tabs.onCreated.addListener(scheduleUpdate);
browser.tabs.onRemoved.addListener(scheduleUpdate);

countTabs();