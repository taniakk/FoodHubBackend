import JWT from 'jsonwebtoken'

export async function CreateToken(data) {
    const payload = {
        id: data._id,
        name: data.name,
        usertype: data.userType
    }

    const token = JWT.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '1h' // Token expires in 1 hour
    })
    return token
}

export function Verify(token) {
    return JWT.verify(token,process.env.JWT_SECRET)
}