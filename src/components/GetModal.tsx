import { Form, Input, Button, Row } from "antd"
import type { IUser } from "../App"
import { useEffect } from "react"

export interface IModal {
    users: IUser | null,
    handleClose: () => void
}
export const GetModal = ({ users,  handleClose }: IModal) => {

    const [form] = Form.useForm()

    const updataForm = () => {
        if (!users) return

        if (users) {
            form.setFieldsValue(users) // Автоматически заполняет поля формы данными юзера!
        } else {
            form.resetFields()
        }
    }

    useEffect(() => {
        updataForm()
    }, [users, form] )
    
    return (
        <Form form={form}
            layout="vertical"
            style={{ padding: '2rem 0' }}>
            <Form.Item
            label='Name'
            name='name'
            >
                < Input readOnly />
            </Form.Item>

            <Form.Item
            label='Age'
            name='age'
            >
                < Input readOnly />
            </Form.Item>

            <Form.Item
            label='Email'
            name={['contacts','email']}
            >
                < Input readOnly />
            </Form.Item>

            <Form.Item
            label='Phone'
            name={['contacts','phone']}
            >
                < Input readOnly />
            </Form.Item>

            <Row justify="end">
            <Form.Item>
                <Button
                type="primary"
                onClick={handleClose}
                >Close</Button>
            </Form.Item>
            </Row>

        </Form>
        
    )
}