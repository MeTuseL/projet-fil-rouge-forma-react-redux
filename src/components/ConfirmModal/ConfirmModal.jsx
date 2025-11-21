function ConfirmModal({ message, onConfirm, onCancel }) {
    return (
        <div style={{
                backgroundColor: 'rgb(205, 84, 84)',
                padding: '5px',
                borderRadius: '8px'}}>
            <p>{message}</p>
            <button onClick={onConfirm}>Confirmer</button>
            <button onClick={onCancel}>Annuler</button>
        </div>
    );
}
export default ConfirmModal;