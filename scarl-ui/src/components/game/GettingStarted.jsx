import React from 'react'

const style = {
    maxWidth: 640,
}

const keyStyle = {
    whiteSpace: 'nowrap',
}

const Key = ({children}) => <kbd style={keyStyle}>{children}</kbd>

const GettingStarted = () => (
    <div style={style}>
        <h3>Getting started</h3>

        <p>
            You are a Nomad envoy (<b style={{color: 'yellow'}}>@</b>). Death is permanent: the save is deleted.
        </p>

        <h4>Controls</h4>
        <table className="table table-condensed">
            <tbody>
                <tr><td><Key>Arrows</Key> <Key>Numpad</Key></td><td>Move. Walk into an enemy to attack.</td></tr>
                <tr><td><Key>Space</Key></td><td>Aim, <Key>Space</Key> again to shoot. <Key>Z</Key> for missiles.</td></tr>
                <tr><td><Key>Ctrl</Key></td><td>Interact with what is around you: stairs, pods, doors, people. <Key>Enter</Key> to choose.</td></tr>
                <tr><td><Key>Enter</Key></td><td>Wait a turn.</td></tr>
                <tr><td><Key>L</Key> <Key>T</Key></td><td>Look around, talk.</td></tr>
                <tr><td><Key>,</Key> <Key>I</Key></td><td>Pick up, inventory.</td></tr>
                <tr><td><Key>A</Key></td><td>Auto-move in a direction; <Key>A</Key> again to explore.</td></tr>
                <tr><td><Key>Esc</Key> <Key>H</Key> <Key>K</Key></td><td>Menu, this guide, all key bindings.</td></tr>
            </tbody>
        </table>

        <h4>Inventory and quick slots</h4>
        <ul>
            <li>
                <Key>I</Key> opens the inventory. <Key>←</Key> <Key>→</Key> switch tabs, <Key>↑</Key> <Key>↓</Key> pick
                an item, <Key>Enter</Key> uses or equips it, <Key>Ctrl</Key> lists every action (drop, recycle).
            </li>
            <li>
                On a usable item, press a number <Key>1</Key>&ndash;<Key>0</Key> to put it in that quick slot. On the
                map, press the number to use it.
            </li>
            <li>
                <b>Put your medkit in a quick slot right away and use it whenever you are hurt.</b> It is not used
                up: each use heals 30 for 30 energy and 30 materials. Energy regenerates, materials do
                not: collect more when you find them. You will not survive without it.
            </li>
        </ul>

        <h4>Assault on the Iridan AI core</h4>
        <p>
            You are in orbit above an Iridan stronghold. Your target is the Iridan Collective AI core, deep underground.
        </p>
        <ol>
            <li>Walk next to the Scippe liaison <b>f</b> and talk (<Key>T</Key>) for a briefing.</li>
            <li>
                Step on one of the assault pods <b>&gt;</b> and use it (<Key>Ctrl</Key>, <Key>Enter</Key>). One lands near the tech
                laboratories, the other near the communications relay.
            </li>
            <li>
                Fight your way down. Scippe troops help on the surface but not deeper. Both routes meet in the central
                cavern, and the AI core lies below.
            </li>
            <li>
                Recycle weapons and armor you don&apos;t need into components (<Key>.</Key> or from the inventory) and
                craft better gear (<Key>C</Key>).
            </li>
        </ol>

        <h4>Campaign (unfinished)</h4>
        <p>
            You wake up aboard your own ship. Talk to the ship computer <b>C</b> (<Key>T</Key>) and use the stasis
            pod <b>&gt;</b> (<Key>Ctrl</Key>) when you are ready to continue the journey.
        </p>
        <p>
            <b>World access</b> in the status bar (or <Key>Tab</Key>) opens the solar system. <b>Travel</b> to a region
            and <b>Disembark</b>. <b>Embark</b> takes you back to the ship. The mine construction site and Scippe DiCe
            have some content, the rest is still to come.
        </p>
    </div>
)

export default GettingStarted
