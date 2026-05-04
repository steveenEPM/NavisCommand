import type { ComponentType } from "react"

export const DivCpt = ({ title, Icon, colorIcon, level }: {
    title: string,
    Icon: ComponentType<{ size: number, color: string }>
    colorIcon: string
    level: number
}) => (
    <div style={{width:"100%"}}>
        <div style={{display:"inline-flex",justifyContent:"space-between",alignItems:"center",width:"100%"}}>
            <div style={{display:"inline-flex",gap:4}}>
                <Icon size={20} color={colorIcon} />
                <h3>{title}</h3>
            </div>
            <span style={{fontWeight:"700",fontSize:15}}>{level}%</span>
        </div>
        <div style={{borderRadius:8,backgroundColor:"#badfd7",width:"100%",height:12,overflow:"hidden"}}>
            <div style={{width:`${level}%`,height:"100%",backgroundColor:"#109379",borderRadius:8}} />
        </div>
    </div>
)