export function Tabs(props) {
  const { todos, selectedTab, setSelectedTab } = props;
  const tabs = ["All", "Open", "Completed"];

  return (
    <div>
      <nav className="tab-container">
        {tabs.map((tab, tabIndex) => {
          const numOfTaks =
            tab == "All"
              ? todos.length
              : tab == "Open"
              ? todos.filter((val) => !val.complete).length
              : todos.filter((val) => val.complete).length;

          return (
            <button
              onClick={() => setSelectedTab(tab)}
              key={tabIndex}
              className={
                "tab-button" + (tab === selectedTab ? "tab-selected" : " ")
              }
            >
              <h4>
                {tab} <span>({numOfTaks})</span>
              </h4>
            </button>
          );
        })}
      </nav>
      <hr />
    </div>
  );
}
