async function countTabs() {
    const tabs = await browser.tabs.query({});
    const count = tabs.length;

    console.log(count);
}

countTabs();