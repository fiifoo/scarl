// Small widgets shared by scarl-ui and scarl-admin. Styles are in ui-kit.css.
import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom'

const classes = (...names) => names.filter(name => !!name).join(' ')

const buttonClasses = (variant, size, className) => classes('btn', `btn-${variant}`, size && `btn-${size}`, className)

// Calls close when the user clicks outside the returned ref's element or presses Escape, while active.
const useDismiss = (active, close) => {
    const ref = useRef(null)

    useEffect(() => {
        if (! active) {
            return undefined
        }

        const onClick = event => {
            if (ref.current && ! ref.current.contains(event.target)) {
                close()
            }
        }
        const onKeyUp = event => {
            if (event.key === 'Escape') {
                close()
            }
        }

        document.addEventListener('click', onClick)
        document.addEventListener('keyup', onKeyUp)

        return () => {
            document.removeEventListener('click', onClick)
            document.removeEventListener('keyup', onKeyUp)
        }
    }, [active, close])

    return ref
}

// variant: default, primary, success, info, danger or link. size: sm or xs.
export const Button = ({variant = 'default', size, className, type = 'button', ...props}) => (
    <button type={type} className={buttonClasses(variant, size, className)} {...props} />
)

const MenuContext = createContext(() => {})

// A button with a caret that opens a menu of MenuItems.
export const SplitButton = ({title, variant = 'default', size, dropup = false, onClick, children}) => {
    const [open, setOpen] = useState(false)
    const close = React.useCallback(() => setOpen(false), [])
    const ref = useDismiss(open, close)
    const button = buttonClasses(variant, size)

    return (
        <div ref={ref} className={classes('btn-group', dropup && 'dropup', open && 'open')}>
            <button type="button" className={button} onClick={onClick}>
                {title}
            </button>
            <button
                type="button"
                className={classes(button, 'dropdown-toggle')}
                aria-label={typeof title === 'string' ? title : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={() => setOpen(! open)}>
                <span className="caret" />
            </button>
            <ul className="dropdown-menu" role="menu">
                <MenuContext.Provider value={close}>
                    {children}
                </MenuContext.Provider>
            </ul>
        </div>
    )
}

export const MenuItem = ({onClick, children}) => {
    const close = useContext(MenuContext)

    return (
        <li role="presentation">
            <button
                type="button"
                role="menuitem"
                onClick={event => {
                    close()
                    if (onClick) {
                        onClick(event)
                    }
                }}>
                {children}
            </button>
        </li>
    )
}

const NavContext = createContext({activeKey: undefined, onSelect: undefined})

// variant: pills or tabs. onSelect receives the selected NavItem's eventKey.
export const Nav = ({variant = 'pills', activeKey, onSelect, className, children, ...props}) => (
    <NavContext.Provider value={{activeKey, onSelect}}>
        <ul className={classes('nav', `nav-${variant}`, className)} {...props}>
            {children}
        </ul>
    </NavContext.Provider>
)

export const NavItem = ({eventKey, children}) => {
    const {activeKey, onSelect} = useContext(NavContext)

    return (
        <li role="presentation" className={eventKey === activeKey ? 'active' : null}>
            <a
                role="button"
                href="#"
                onClick={event => {
                    event.preventDefault()
                    if (onSelect) {
                        onSelect(eventKey)
                    }
                }}>
                {children}
            </a>
        </li>
    )
}

// Only declares a tab for Tabs: its title, eventKey and content (children).
export const Tab = () => null

// Shows the active Tab's content under a nav. Controlled with activeKey, or starts from defaultActiveKey or the first tab.
export const Tabs = ({variant = 'tabs', activeKey, defaultActiveKey, onSelect, children}) => {
    const tabs = React.Children.toArray(children).filter(tab => !! tab)
    const [selected, setSelected] = useState(defaultActiveKey !== undefined ? defaultActiveKey : tabs.length > 0 ? tabs[0].props.eventKey : undefined)
    const active = activeKey !== undefined ? activeKey : selected
    const current = tabs.find(tab => tab.props.eventKey === active)

    const select = key => {
        setSelected(key)
        if (onSelect) {
            onSelect(key)
        }
    }

    return (
        <div>
            <Nav variant={variant} activeKey={active} onSelect={select} role="tablist">
                {tabs.map(tab => (
                    <NavItem key={tab.props.eventKey} eventKey={tab.props.eventKey}>
                        {tab.props.title}
                    </NavItem>
                ))}
            </Nav>
            <div className="tab-content">
                {current ? current.props.children : null}
            </div>
        </div>
    )
}

// A dialog over a dimmed page. Closes with its close button, Escape or a click outside it. size: lg.
export const Modal = ({show, onHide, title, size, children}) => {
    const dialog = useRef(null)

    // While open: lock page scrolling without letting the page shift, and keep keyboard focus in the dialog.
    useEffect(() => {
        if (! show) {
            return undefined
        }

        const body = document.body
        const scrollbar = window.innerWidth - document.documentElement.clientWidth
        const paddingRight = body.style.paddingRight
        const focused = document.activeElement

        body.classList.add('modal-open')
        if (scrollbar > 0) {
            body.style.paddingRight = `${scrollbar}px`
        }
        if (dialog.current) {
            dialog.current.focus()
        }

        return () => {
            body.classList.remove('modal-open')
            body.style.paddingRight = paddingRight
            if (focused && focused.focus) {
                focused.focus()
            }
        }
    }, [show])

    useEffect(() => {
        if (! show) {
            return undefined
        }

        const onKeyUp = event => {
            if (event.key === 'Escape') {
                onHide()
            }
        }

        document.addEventListener('keyup', onKeyUp)

        return () => document.removeEventListener('keyup', onKeyUp)
    }, [show, onHide])

    if (! show) {
        return null
    }

    return ReactDOM.createPortal(
        <React.Fragment>
            <div className="modal-backdrop" />
            <div
                ref={dialog}
                className="modal"
                role="dialog"
                tabIndex={-1}
                onClick={event => {
                    if (event.target === event.currentTarget) {
                        onHide()
                    }
                }}>
                <div className={classes('modal-dialog', size && `modal-${size}`)}>
                    <div className="modal-content">
                        <div className="modal-header">
                            <button type="button" className="close" onClick={onHide}>
                                <span aria-hidden="true">&times;</span>
                                <span className="sr-only">Close</span>
                            </button>
                            <h4 className="modal-title">{title}</h4>
                        </div>
                        <div className="modal-body">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </React.Fragment>,
        document.body
    )
}
