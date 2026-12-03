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

countTabs();