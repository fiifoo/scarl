import React from 'react'
import MenuItem from '../MenuItem.jsx'

const ActionBar = props =>  {
    const {crafting, gettingStarted, inventory, keyBindings, messageLog, playerInfo, world} = props

    return (
        <div>
            <MenuItem onClick={gettingStarted} label="Getting started" />
            <MenuItem onClick={inventory} label="Inventory" />
            <MenuItem onClick={crafting} label="Crafting" />
            <MenuItem onClick={playerInfo} label="Player character" />
            <MenuItem onClick={world} label="World" />
            <MenuItem onClick={messageLog} label="Message log" />
            <MenuItem onClick={keyBindings} label="Key bindings"/>
        </div>
    )
}

export default ActionBar
