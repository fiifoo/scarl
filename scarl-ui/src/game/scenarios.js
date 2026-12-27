// Ids are ids of worlds in the game data.
export const DEFAULT_SCENARIO = 'main'

export const scenarios = [
    {id: DEFAULT_SCENARIO, name: 'Assault on the Iridan AI core'},
    {id: 'campaign', name: 'Campaign (unfinished)'},
    {id: 'archive', name: 'The Drowned Archive'},
]

// Games created before there were scenarios to choose from do not have one.
export const getScenarioName = (id = DEFAULT_SCENARIO) => (
    (scenarios.find(x => x.id === id) || {name: id}).name
)
