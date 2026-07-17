import { Avatar } from "@nextui-org/react"

export const AvatarNext = () => {
    return <div className="flex items-center gap-4">
        <Avatar alt="John Doe" src="https://picsum.photos/200/300" />
        <Avatar
            alt="Blue"
            src="https://picsum.photos/200/300"
            bordered
            squared
        />
        <Avatar
            alt="Blue"
            src="https://picsum.photos/200/300"
            bordered
            squared
            size="lg"
        />
    </div>
}
