const LIST_SECTIONS = ['skills', 'education', 'projects', 'links']

function checkSection(section) {
  if (!LIST_SECTIONS.includes(section)) {
    throw new Error(`Unknown portfolio section: ${section}`)
  }
}

export function portfolioReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_PROFILE':
      return {
        ...state,
        profile: { ...state.profile, ...action.payload }
      }

    case 'ADD_ITEM': {
      const { section, item } = action.payload
      checkSection(section)
      return {
        ...state,
        [section]: [...state[section], item]
      }
    }

    case 'UPDATE_ITEM': {
      const { section, item } = action.payload
      checkSection(section)
      return {
        ...state,
        [section]: state[section].map((entry) =>
          entry.id === item.id ? item : entry
        )
      }
    }

    case 'REMOVE_ITEM': {
      const { section, id } = action.payload
      checkSection(section)
      return {
        ...state,
        [section]: state[section].filter((entry) => entry.id !== id)
      }
    }

    case 'SET_THEME':
      return {
        ...state,
        theme: { ...state.theme, ...action.payload }
      }

    case 'SET_SECTION': {
      const { section, items } = action.payload
      checkSection(section)
      return {
        ...state,
        [section]: items
      }
    }

    case 'LOAD_PORTFOLIO':
    case 'IMPORT_PORTFOLIO':
    case 'RESET_PORTFOLIO':
      return action.payload

    default:
      throw new Error(`Unknown action type: ${action.type}`)
  }
}