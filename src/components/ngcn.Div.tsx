export const DivItem = ({ h3, labels }: { h3: string, labels: string }) => (
    <div style={{ width: 130 }}>
        <h3 className="mutedFored" style={{fontSize:11}}>{h3}</h3>
        <span style={{fontWeight:"600"}}>{labels}</span>
    </div>
)