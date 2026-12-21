// Pretty prints JSON the way play-json (Jackson) did, so files written by the admin tool keep clean diffs.
const pretty = (value, indent) => {
    if (Array.isArray(value)) {
        return value.length ? `[ ${value.map(x => pretty(x, indent)).join(', ')} ]` : '[ ]'
    }
    if (value !== null && typeof value === 'object') {
        const keys = Object.keys(value)
        if (! keys.length) {
            return '{ }'
        }
        const inner = indent + '  '
        const fields = keys.map(key => `${inner}${JSON.stringify(key)} : ${pretty(value[key], inner)}`)

        return `{\n${fields.join(',\n')}\n${indent}}`
    }

    return JSON.stringify(value)
}

export default value => pretty(value, '')
