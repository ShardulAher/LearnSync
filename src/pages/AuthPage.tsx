
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { GraduationCap, Users, BookOpen } from 'lucide-react';

interface FormData {
  name: string;
  prn: string;
  email: string;
  department: string;
  year: string;
  username: string;
  password: string;
}

const departments = [
'Computer Engineering',
'Mechanical Engineering',
'Electrical Engineering',
'Civil Engineering',
'Electronics & Telecommunication',
'Information Technology'];


const years = ['First Year', 'Second Year', 'Third Year', 'Fourth Year'];

export default function AuthPage() {
  const { login } = useAuth();
  const [activeTab, setActiveTab] = useState('student-login');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState<FormData>({
    name: '',
    prn: '',
    email: '',
    department: '',
    year: '',
    username: '',
    password: ''
  });

  const handleLogin = (e: React.FormEvent, userType: 'student' | 'alumni') => {
    e.preventDefault();

    if (!loginData.username || !loginData.password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    // Mock login - in real app, this would validate against a database
    const mockUser = {
      id: Date.now().toString(),
      name: userType === 'student' ? 'John Doe' : 'Dr. Jane Smith',
      prn: userType === 'student' ? 'PRN001' : 'ALM001',
      email: loginData.username + '@college.edu',
      department: 'Computer Engineering',
      year: userType === 'student' ? 'Third Year' : undefined,
      username: loginData.username,
      role: userType
    };

    login(mockUser);
    toast({
      title: "Login Successful",
      description: `Welcome to CollegeHUB, ${mockUser.name}!`
    });
  };

  const handleRegister = (e: React.FormEvent, userType: 'student' | 'alumni') => {
    e.preventDefault();

    const requiredFields = userType === 'student' ?
    Object.values(registerData).every((value) => value !== '') :
    Object.entries(registerData).every(([key, value]) => key === 'year' || value !== '');

    if (!requiredFields) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      ...registerData,
      role: userType,
      year: userType === 'alumni' ? undefined : registerData.year
    };

    login(newUser);
    toast({
      title: "Registration Successful",
      description: `Welcome to CollegeHUB, ${newUser.name}!`
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" data-id="dltaitz52" data-path="src/pages/AuthPage.tsx">
      <div className="w-full max-w-6xl" data-id="djoh9udnf" data-path="src/pages/AuthPage.tsx">
        {/* Header */}
        <div className="text-center mb-8" data-id="1n1bwklqf" data-path="src/pages/AuthPage.tsx">
          <div className="flex items-center justify-center gap-3 mb-4" data-id="u17xzzo01" data-path="src/pages/AuthPage.tsx">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center" data-id="j2us9kaiy" data-path="src/pages/AuthPage.tsx">
              <GraduationCap className="w-6 h-6 text-white" data-id="3he75fvrf" data-path="src/pages/AuthPage.tsx" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" data-id="fatny1cb8" data-path="src/pages/AuthPage.tsx">
              CollegeHUB
            </h1>
          </div>
          <p className="text-lg text-gray-600 mb-6" data-id="f4ocskuh9" data-path="src/pages/AuthPage.tsx">Your Gateway to E-Learning, Marketplace & Alumni Network</p>
          
          <div className="flex justify-center gap-6 mb-8" data-id="0isqojtlk" data-path="src/pages/AuthPage.tsx">
            <Badge variant="outline" className="px-4 py-2" data-id="pxc48wrrb" data-path="src/pages/AuthPage.tsx">
              <BookOpen className="w-4 h-4 mr-2" data-id="t8shzi35a" data-path="src/pages/AuthPage.tsx" />
              E-Learning Platform
            </Badge>
            <Badge variant="outline" className="px-4 py-2" data-id="8tsy00o9r" data-path="src/pages/AuthPage.tsx">
              <Users className="w-4 h-4 mr-2" data-id="ogdly25um" data-path="src/pages/AuthPage.tsx" />
              College Bazaar
            </Badge>
            <Badge variant="outline" className="px-4 py-2" data-id="ix7ukm7b6" data-path="src/pages/AuthPage.tsx">
              <GraduationCap className="w-4 h-4 mr-2" data-id="wi8discmz" data-path="src/pages/AuthPage.tsx" />
              Alumni Network
            </Badge>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8" data-id="7wqww66ck" data-path="src/pages/AuthPage.tsx">
          {/* Student Authentication */}
          <Card className="shadow-xl" data-id="lqzzscpb4" data-path="src/pages/AuthPage.tsx">
            <CardHeader className="text-center" data-id="w7rcicajk" data-path="src/pages/AuthPage.tsx">
              <CardTitle className="text-2xl text-blue-600" data-id="v99b5d3j1" data-path="src/pages/AuthPage.tsx">Student Portal</CardTitle>
              <CardDescription data-id="i03m3cn1d" data-path="src/pages/AuthPage.tsx">Access E-Learning & College Bazaar</CardDescription>
            </CardHeader>
            <CardContent data-id="l6bkgow9b" data-path="src/pages/AuthPage.tsx">
              <Tabs value={activeTab.startsWith('student') ? activeTab : 'student-login'} onValueChange={setActiveTab} data-id="i3nwvfzys" data-path="src/pages/AuthPage.tsx">
                <TabsList className="grid w-full grid-cols-2" data-id="05dy3cnlv" data-path="src/pages/AuthPage.tsx">
                  <TabsTrigger value="student-login" data-id="tjmqt0t4b" data-path="src/pages/AuthPage.tsx">Login</TabsTrigger>
                  <TabsTrigger value="student-register" data-id="0vqaqxgf9" data-path="src/pages/AuthPage.tsx">Register</TabsTrigger>
                </TabsList>
                
                <TabsContent value="student-login" data-id="cd2any6pg" data-path="src/pages/AuthPage.tsx">
                  <form onSubmit={(e) => handleLogin(e, 'student')} className="space-y-4" data-id="z4c61svz5" data-path="src/pages/AuthPage.tsx">
                    <div data-id="ejg1aira2" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="student-username" data-id="wyjrpc3rs" data-path="src/pages/AuthPage.tsx">Username</Label>
                      <Input
                        id="student-username"
                        type="text"
                        value={loginData.username}
                        onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                        placeholder="Enter your username" data-id="410n397cj" data-path="src/pages/AuthPage.tsx" />

                    </div>
                    <div data-id="fq1wc22ud" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="student-password" data-id="in69o1nye" data-path="src/pages/AuthPage.tsx">Password</Label>
                      <Input
                        id="student-password"
                        type="password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        placeholder="Enter your password" data-id="ul07lzklr" data-path="src/pages/AuthPage.tsx" />

                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" data-id="lbuh52x05" data-path="src/pages/AuthPage.tsx">
                      Login as Student
                    </Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="student-register" data-id="0leuk2u9g" data-path="src/pages/AuthPage.tsx">
                  <form onSubmit={(e) => handleRegister(e, 'student')} className="space-y-4" data-id="drfad5syo" data-path="src/pages/AuthPage.tsx">
                    <div className="grid grid-cols-2 gap-4" data-id="7h049tmfc" data-path="src/pages/AuthPage.tsx">
                      <div data-id="r51c2tqbp" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="student-name" data-id="afho0k1sj" data-path="src/pages/AuthPage.tsx">Full Name</Label>
                        <Input
                          id="student-name"
                          value={registerData.name}
                          onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                          placeholder="Your full name" data-id="k1g25tid6" data-path="src/pages/AuthPage.tsx" />

                      </div>
                      <div data-id="irw4f6rdp" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="student-prn" data-id="xrgyvv6g6" data-path="src/pages/AuthPage.tsx">PRN</Label>
                        <Input
                          id="student-prn"
                          value={registerData.prn}
                          onChange={(e) => setRegisterData({ ...registerData, prn: e.target.value })}
                          placeholder="Your PRN" data-id="2kf9zancr" data-path="src/pages/AuthPage.tsx" />

                      </div>
                    </div>
                    
                    <div data-id="ogzw8kkgp" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="student-email" data-id="c8c7n13sn" data-path="src/pages/AuthPage.tsx">Email</Label>
                      <Input
                        id="student-email"
                        type="email"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        placeholder="your.email@college.edu" data-id="au4al9e4h" data-path="src/pages/AuthPage.tsx" />

                    </div>
                    
                    <div className="grid grid-cols-2 gap-4" data-id="l5puc2dli" data-path="src/pages/AuthPage.tsx">
                      <div data-id="j4rg8ynft" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="student-department" data-id="wxe4wvbaw" data-path="src/pages/AuthPage.tsx">Department</Label>
                        <Select value={registerData.department} onValueChange={(value) => setRegisterData({ ...registerData, department: value })} data-id="fqpjzisrq" data-path="src/pages/AuthPage.tsx">
                          <SelectTrigger data-id="qzfclup35" data-path="src/pages/AuthPage.tsx">
                            <SelectValue placeholder="Select department" data-id="oeqze309w" data-path="src/pages/AuthPage.tsx" />
                          </SelectTrigger>
                          <SelectContent data-id="lazr1g56c" data-path="src/pages/AuthPage.tsx">
                            {departments.map((dept) =>
                            <SelectItem key={dept} value={dept} data-id="1qviqzh0c" data-path="src/pages/AuthPage.tsx">{dept}</SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                      <div data-id="5lffzbzhj" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="student-year" data-id="33asqls2m" data-path="src/pages/AuthPage.tsx">Year</Label>
                        <Select value={registerData.year} onValueChange={(value) => setRegisterData({ ...registerData, year: value })} data-id="qdzrjfq62" data-path="src/pages/AuthPage.tsx">
                          <SelectTrigger data-id="27g296sgn" data-path="src/pages/AuthPage.tsx">
                            <SelectValue placeholder="Select year" data-id="d5yol6cor" data-path="src/pages/AuthPage.tsx" />
                          </SelectTrigger>
                          <SelectContent data-id="i2a6wgi6a" data-path="src/pages/AuthPage.tsx">
                            {years.map((year) =>
                            <SelectItem key={year} value={year} data-id="csn8ueea3" data-path="src/pages/AuthPage.tsx">{year}</SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4" data-id="6s9ngbo93" data-path="src/pages/AuthPage.tsx">
                      <div data-id="epp2iiwau" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="student-reg-username" data-id="x3gzjr3ir" data-path="src/pages/AuthPage.tsx">Username</Label>
                        <Input
                          id="student-reg-username"
                          value={registerData.username}
                          onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                          placeholder="Choose username" data-id="d4my8p6fh" data-path="src/pages/AuthPage.tsx" />

                      </div>
                      <div data-id="y1qi5a1ua" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="student-reg-password" data-id="gxc99atab" data-path="src/pages/AuthPage.tsx">Password</Label>
                        <Input
                          id="student-reg-password"
                          type="password"
                          value={registerData.password}
                          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                          placeholder="Create password" data-id="iojavk3x7" data-path="src/pages/AuthPage.tsx" />

                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" data-id="flu2rju3p" data-path="src/pages/AuthPage.tsx">
                      Register as Student
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Alumni Authentication */}
          <Card className="shadow-xl" data-id="l6pus894q" data-path="src/pages/AuthPage.tsx">
            <CardHeader className="text-center" data-id="tk96hgfbb" data-path="src/pages/AuthPage.tsx">
              <CardTitle className="text-2xl text-purple-600" data-id="wlhd8nc1w" data-path="src/pages/AuthPage.tsx">Alumni Portal</CardTitle>
              <CardDescription data-id="a8xcd8ji4" data-path="src/pages/AuthPage.tsx">Connect with Alumni Network</CardDescription>
            </CardHeader>
            <CardContent data-id="5gfv91087" data-path="src/pages/AuthPage.tsx">
              <Tabs value={activeTab.startsWith('alumni') ? activeTab : 'alumni-login'} onValueChange={setActiveTab} data-id="nri4o3g3v" data-path="src/pages/AuthPage.tsx">
                <TabsList className="grid w-full grid-cols-2" data-id="olns0qu0g" data-path="src/pages/AuthPage.tsx">
                  <TabsTrigger value="alumni-login" data-id="wba9l21ng" data-path="src/pages/AuthPage.tsx">Login</TabsTrigger>
                  <TabsTrigger value="alumni-register" data-id="hzkx88wk8" data-path="src/pages/AuthPage.tsx">Register</TabsTrigger>
                </TabsList>
                
                <TabsContent value="alumni-login" data-id="a23uvim0c" data-path="src/pages/AuthPage.tsx">
                  <form onSubmit={(e) => handleLogin(e, 'alumni')} className="space-y-4" data-id="77sr5wib0" data-path="src/pages/AuthPage.tsx">
                    <div data-id="1ns22wcmz" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="alumni-username" data-id="092vim5sz" data-path="src/pages/AuthPage.tsx">Username</Label>
                      <Input
                        id="alumni-username"
                        type="text"
                        value={loginData.username}
                        onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                        placeholder="Enter your username" data-id="lq0f79bep" data-path="src/pages/AuthPage.tsx" />

                    </div>
                    <div data-id="a2q2ry9tq" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="alumni-password" data-id="mo559yw5n" data-path="src/pages/AuthPage.tsx">Password</Label>
                      <Input
                        id="alumni-password"
                        type="password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        placeholder="Enter your password" data-id="53ek1f3q8" data-path="src/pages/AuthPage.tsx" />

                    </div>
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" data-id="e0g7ckmzq" data-path="src/pages/AuthPage.tsx">
                      Login as Alumni
                    </Button>
                  </form>
                </TabsContent>
                
                <TabsContent value="alumni-register" data-id="1r3pwddvh" data-path="src/pages/AuthPage.tsx">
                  <form onSubmit={(e) => handleRegister(e, 'alumni')} className="space-y-4" data-id="o1b8el8p3" data-path="src/pages/AuthPage.tsx">
                    <div className="grid grid-cols-2 gap-4" data-id="zo0oray8f" data-path="src/pages/AuthPage.tsx">
                      <div data-id="1acstzlfm" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="alumni-name" data-id="nthga72mt" data-path="src/pages/AuthPage.tsx">Full Name</Label>
                        <Input
                          id="alumni-name"
                          value={registerData.name}
                          onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                          placeholder="Your full name" data-id="nm4zvlvdz" data-path="src/pages/AuthPage.tsx" />

                      </div>
                      <div data-id="8z0kst2we" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="alumni-prn" data-id="vz7an3xc9" data-path="src/pages/AuthPage.tsx">Alumni ID</Label>
                        <Input
                          id="alumni-prn"
                          value={registerData.prn}
                          onChange={(e) => setRegisterData({ ...registerData, prn: e.target.value })}
                          placeholder="Your alumni ID" data-id="fsrnx4h3w" data-path="src/pages/AuthPage.tsx" />

                      </div>
                    </div>
                    
                    <div data-id="dnt6vsfh0" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="alumni-email" data-id="6kpfneyvu" data-path="src/pages/AuthPage.tsx">Email</Label>
                      <Input
                        id="alumni-email"
                        type="email"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        placeholder="your.email@company.com" data-id="y9vur25wz" data-path="src/pages/AuthPage.tsx" />

                    </div>
                    
                    <div data-id="0wa95v29y" data-path="src/pages/AuthPage.tsx">
                      <Label htmlFor="alumni-department" data-id="1bkpqms00" data-path="src/pages/AuthPage.tsx">Department (Graduated From)</Label>
                      <Select value={registerData.department} onValueChange={(value) => setRegisterData({ ...registerData, department: value })} data-id="ghwl81zyp" data-path="src/pages/AuthPage.tsx">
                        <SelectTrigger data-id="dpw6k8ehl" data-path="src/pages/AuthPage.tsx">
                          <SelectValue placeholder="Select department" data-id="mx8374maf" data-path="src/pages/AuthPage.tsx" />
                        </SelectTrigger>
                        <SelectContent data-id="tgl73wg6m" data-path="src/pages/AuthPage.tsx">
                          {departments.map((dept) =>
                          <SelectItem key={dept} value={dept} data-id="u0vo30lb8" data-path="src/pages/AuthPage.tsx">{dept}</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4" data-id="a25atafca" data-path="src/pages/AuthPage.tsx">
                      <div data-id="cbknc6m4t" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="alumni-reg-username" data-id="rtjtyn8xf" data-path="src/pages/AuthPage.tsx">Username</Label>
                        <Input
                          id="alumni-reg-username"
                          value={registerData.username}
                          onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                          placeholder="Choose username" data-id="gnn83h85q" data-path="src/pages/AuthPage.tsx" />

                      </div>
                      <div data-id="h8c147zjj" data-path="src/pages/AuthPage.tsx">
                        <Label htmlFor="alumni-reg-password" data-id="q6n8fmwuj" data-path="src/pages/AuthPage.tsx">Password</Label>
                        <Input
                          id="alumni-reg-password"
                          type="password"
                          value={registerData.password}
                          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                          placeholder="Create password" data-id="8oi7lgvft" data-path="src/pages/AuthPage.tsx" />

                      </div>
                    </div>
                    
                    <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" data-id="jae4mhhd2" data-path="src/pages/AuthPage.tsx">
                      Register as Alumni
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>);

}