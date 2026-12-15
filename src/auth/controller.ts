import type { Request, Response } from "express";
import { signupPayloadModel } from "./models.js";
import { db } from "../db/index.js";
import { UsersTable } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { createHmac, publicDecrypt, randomBytes } from "node:crypto";
import { createUserToken, type userTokenplayload } from "./utils/token.js";

class Authenticationcontroller {
  public async handleSignup(req: Request, res: Response) {
    // 1. Validate request body
    const validationResult = await signupPayloadModel.safeParseAsync(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: "Body validation failed",
        error: validationResult.error.format,
      });
    }

    const { firstName, lastName, email, password } = validationResult.data;

    // 2. Check existing user
    const userEmailResult = await db
      .select()
      .from(UsersTable)
      .where(eq(UsersTable.email, email));

    if (userEmailResult.length > 0) {
      return res.status(400).json({
        error: "Duplicate entry",
        message: "User already exists",
      });
    }

    // 3. Generate salt
    const salt = randomBytes(25).toString("hex");

    // 4. Hash password
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    // 5. Insert user into database
    const result = await db
      .insert(UsersTable)
      .values({
        firstName,
        lastName,
        email,
        password: hash,
        salt,
      })
      .returning({ id: UsersTable.id });

    // 6. Check created user
    const createdUser = result[0];

    if (!createdUser) {
      return res.status(500).json({
        message: "User creation failed",
      });
    }

    // 7. Send response
    return res.status(201).json({
      message: "User has been created successfully",
      data: {
        id: createdUser.id,
      },
    });
  }

  public async handleSignin(req: Request, res: Response) {
    const validationResult = await signupPayloadModel.safeParseAsync(req.body);
    if (!validationResult.success) {
      return res.status(400).json({
        message: "Body validation failed",
        error: validationResult.error.format,
      });
    }
    const { email, password } = validationResult.data;
    const [userSelect] = await db
      .select()
      .from(UsersTable)
      .where(eq(UsersTable.email, email));
    if (!userSelect) {
      return res
        .status(404)
        .json({ message: `user with email ${email} does not exists` });
    }
    const salt = userSelect.salt!;
    const hash = createHmac("sha256",salt).update(password).digest('hex')
    if (userSelect.password !== hash) {
      return res.status(400).json({
        Message:"password or email is invalid"
      })

    }
    
     const token = createUserToken ({id:userSelect.id})
    return res.json({message :'signin success',data:{token:token}})
  }
  public async handleme(req:Request,res:Response) {
       // @ts-ignore
    const {id} = req.user! as userTokenplayload
     
    const [userResult]= await db.select().from(UsersTable).where(eq(UsersTable.id,id))
    return res.json({
      firstname:userResult?.firstName,
      lastname:userResult?.lastName,
      email:userResult?.email
    })
  }
}

export default Authenticationcontroller;
