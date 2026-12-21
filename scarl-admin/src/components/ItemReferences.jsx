import React from 'react'
import { Modal } from 'ui-kit'

const NoReferences = () => <i className="text-muted">No references</i>

const ItemReferences = ({references, hideItemReferences, showReferenceItem}) => {
    const title = references && (
        <span>
            References: {references.model.id} ({references.id})
        </span>
    )

    const renderReference = (reference, index) => (
        <div key={index}>
            <button
                type="button"
                className="btn btn-link"
                onClick={() => showReferenceItem(reference)}>
                {reference.join(' \\ ')}
            </button>
        </div>
    )

    return  (
        <Modal show={!!references} onHide={hideItemReferences} size="lg" title={title}>
            {references && !references.references.isEmpty() ? (
                references.references.map(renderReference).toArray()
            ) : (
                <NoReferences />
            )}
        </Modal>
    )
}

export default ItemReferences
