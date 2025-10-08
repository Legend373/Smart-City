import Joi from "joi"

export const validateRegister = (data) => {
    const schema = Joi.object({
        name: Joi.string().required().min(2).max(50),
        email: Joi.string().required().email(),
        password: Joi.string().required().min(6),
        phone: Joi.string().optional(),
        address: Joi.object({
            street: Joi.string(),
            city: Joi.string(),
            state: Joi.string(),
            zipCode: Joi.string(),
        }).optional(),
    })

    return schema.validate(data)
}

export const validateLogin = (data) => {
    const schema = Joi.object({
        email: Joi.string().required().email(),
        password: Joi.string().required(),
    })

    return schema.validate(data)
}

export const validateCivicReport = (data) => {
    const schema = Joi.object({
        category: Joi.string().required().valid("pothole", "streetlight", "graffiti", "trash", "parking", "noise", "other"),
        title: Joi.string().required().min(5).max(100),
        description: Joi.string().required().min(10),
        location: Joi.object({
            address: Joi.string().required(),
            latitude: Joi.number().required(),
            longitude: Joi.number().required(),
        }).required(),
        priority: Joi.string().valid("low", "medium", "high", "urgent").optional(),
        images: Joi.array().items(Joi.string()).optional(),
        serviceCode: Joi.string().optional(),
    })

    return schema.validate(data)
}

export const validateUtilityAccount = (data) => {
    const schema = Joi.object({
        utilityType: Joi.string().required().valid("electricity", "water", "gas", "internet"),
        provider: Joi.string().required(),
        accountNumber: Joi.string().required(),
        alerts: Joi.object({
            highUsage: Joi.object({
                enabled: Joi.boolean(),
                threshold: Joi.number(),
            }),
            billDue: Joi.object({
                enabled: Joi.boolean(),
                daysBefore: Joi.number(),
            }),
        }).optional(),
    })

    return schema.validate(data)
}
