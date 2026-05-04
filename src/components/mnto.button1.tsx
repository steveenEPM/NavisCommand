type Props = {
    label: string,
    condition: boolean,
    numero: number
    onClick: () => void
}

export const Buttons = ({ label, condition, numero, onClick }: Props) => (
    <a className={`btn_status ${condition ? "active" : ""}`} style={{ display: "inline-flex", gap: 4, alignItems: "center" }} onClick={onClick}>
        <span style={{ fontSize: 13, fontWeight: "600" }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: "600",borderRadius:180,width:20,height:20,backgroundColor:"#d4f3ed",color:"#0D735E",display:"flex",alignItems:"center",justifyContent:"center"}}>{numero}</span>
    </a>
)