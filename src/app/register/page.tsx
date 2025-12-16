import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BotMessageSquare } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="mx-auto w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <BotMessageSquare className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold">投标天才</h1>
          </div>
          <CardTitle className="text-2xl">注册</CardTitle>
          <CardDescription>
            输入您的信息以创建账户
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="first-name">名</Label>
                <Input id="first-name" placeholder="小明" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="last-name">姓</Label>
                <Input id="last-name" placeholder="王" required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">邮箱</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">密码</Label>
              <Input id="password" type="password" />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" asChild>
                <Link href="/">创建账户</Link>
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            已经有账户了？{' '}
            <Link href="/login" className="underline">
              登录
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
