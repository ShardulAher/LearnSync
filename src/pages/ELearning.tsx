import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, FileText, Search, Upload, TrendingUp } from 'lucide-react';
import Navigation from '@/components/Navigation';

const departments = [
{
  id: 'computer',
  name: 'Computer Engineering',
  professors: 8,
  students: 245,
  notes: 156,
  description: 'Programming, Data Structures, Software Engineering, AI/ML',
  color: 'bg-blue-100 text-blue-800',
  icon: '💻'
},
{
  id: 'mechanical',
  name: 'Mechanical Engineering',
  professors: 6,
  students: 198,
  notes: 89,
  description: 'Thermodynamics, Manufacturing, CAD, Robotics',
  color: 'bg-orange-100 text-orange-800',
  icon: '⚙️'
},
{
  id: 'electrical',
  name: 'Electrical Engineering',
  professors: 7,
  students: 167,
  notes: 134,
  description: 'Power Systems, Electronics, Control Systems, Signal Processing',
  color: 'bg-yellow-100 text-yellow-800',
  icon: '⚡'
},
{
  id: 'civil',
  name: 'Civil Engineering',
  professors: 5,
  students: 123,
  notes: 76,
  description: 'Structural Engineering, Construction, Transportation, Environment',
  color: 'bg-green-100 text-green-800',
  icon: '🏗️'
},
{
  id: 'electronics',
  name: 'Electronics & Telecommunication',
  professors: 6,
  students: 156,
  notes: 98,
  description: 'Communication Systems, VLSI, Embedded Systems, IoT',
  color: 'bg-purple-100 text-purple-800',
  icon: '📡'
},
{
  id: 'it',
  name: 'Information Technology',
  professors: 7,
  students: 234,
  notes: 143,
  description: 'Web Development, Database, Networks, Cybersecurity',
  color: 'bg-pink-100 text-pink-800',
  icon: '🌐'
}];


const recentUploads = [
{ title: 'Data Structures - Tree Implementation', professor: 'Dr. Sanil Gandhi', department: 'Computer Engineering', uploadedBy: 'Student', time: '2 hours ago' },
{ title: 'Thermodynamics - Heat Transfer Notes', professor: 'Dr. Rajesh Patil', department: 'Mechanical Engineering', uploadedBy: 'Professor', time: '4 hours ago' },
{ title: 'Digital Signal Processing Assignment', professor: 'Dr. Priya Sharma', department: 'Electronics & Telecommunication', uploadedBy: 'Student', time: '6 hours ago' },
{ title: 'Database Management System - SQL Queries', professor: 'Pranali Bhosale', department: 'Information Technology', uploadedBy: 'Professor', time: '1 day ago' }];


export default function ELearning() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50" data-id="o2fb7f8o2" data-path="src/pages/ELearning.tsx">
      <Navigation data-id="j7kitx7ey" data-path="src/pages/ELearning.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="htwb5i1ed" data-path="src/pages/ELearning.tsx">
        {/* Header */}
        <div className="mb-8" data-id="5fiacc4tm" data-path="src/pages/ELearning.tsx">
          <div className="flex items-center justify-between" data-id="00y9nrz55" data-path="src/pages/ELearning.tsx">
            <div data-id="iseo92766" data-path="src/pages/ELearning.tsx">
              <h1 className="text-3xl font-bold text-gray-900" data-id="9ci7u46l3" data-path="src/pages/ELearning.tsx">E-Learning Platform</h1>
              <p className="text-gray-600 mt-1" data-id="k7g0dsjzk" data-path="src/pages/ELearning.tsx">Access course materials, notes, and assignments from all departments</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700" data-id="3pbt9abug" data-path="src/pages/ELearning.tsx">
              <Upload className="w-4 h-4 mr-2" data-id="8k5orx2fr" data-path="src/pages/ELearning.tsx" />
              Upload Material
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8" data-id="8smynnv0u" data-path="src/pages/ELearning.tsx">
          <div className="relative max-w-md" data-id="4u1dtlfry" data-path="src/pages/ELearning.tsx">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" data-id="ccldqfpg0" data-path="src/pages/ELearning.tsx" />
            <Input
              placeholder="Search for courses, professors, or materials..."
              className="pl-10" data-id="k57wgx3lp" data-path="src/pages/ELearning.tsx" />

          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" data-id="yyrw0fert" data-path="src/pages/ELearning.tsx">
          <Card data-id="qv2ykgro2" data-path="src/pages/ELearning.tsx">
            <CardContent className="p-6" data-id="z6tbabbza" data-path="src/pages/ELearning.tsx">
              <div className="flex items-center justify-between" data-id="7a40mn31w" data-path="src/pages/ELearning.tsx">
                <div data-id="j98pkyo5x" data-path="src/pages/ELearning.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="honnrwvcq" data-path="src/pages/ELearning.tsx">Total Departments</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="lo081l6yr" data-path="src/pages/ELearning.tsx">{departments.length}</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-600" data-id="y4gpwbyd6" data-path="src/pages/ELearning.tsx" />
              </div>
            </CardContent>
          </Card>
          
          <Card data-id="j9xab02xz" data-path="src/pages/ELearning.tsx">
            <CardContent className="p-6" data-id="nyxmjepi2" data-path="src/pages/ELearning.tsx">
              <div className="flex items-center justify-between" data-id="pt7kki00t" data-path="src/pages/ELearning.tsx">
                <div data-id="jhbt2hv8k" data-path="src/pages/ELearning.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="pdg7q1zfn" data-path="src/pages/ELearning.tsx">Total Professors</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="w4i7o24ke" data-path="src/pages/ELearning.tsx">{departments.reduce((sum, dept) => sum + dept.professors, 0)}</p>
                </div>
                <Users className="w-8 h-8 text-green-600" data-id="ldv9y5spe" data-path="src/pages/ELearning.tsx" />
              </div>
            </CardContent>
          </Card>
          
          <Card data-id="c0ncrfmr0" data-path="src/pages/ELearning.tsx">
            <CardContent className="p-6" data-id="be42so4qm" data-path="src/pages/ELearning.tsx">
              <div className="flex items-center justify-between" data-id="xm6gjcpyi" data-path="src/pages/ELearning.tsx">
                <div data-id="3mu76jwgs" data-path="src/pages/ELearning.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="s8d0hqvjq" data-path="src/pages/ELearning.tsx">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="d5q6yy996" data-path="src/pages/ELearning.tsx">{departments.reduce((sum, dept) => sum + dept.students, 0)}</p>
                </div>
                <Users className="w-8 h-8 text-purple-600" data-id="60njn07zp" data-path="src/pages/ELearning.tsx" />
              </div>
            </CardContent>
          </Card>
          
          <Card data-id="9nlij7y94" data-path="src/pages/ELearning.tsx">
            <CardContent className="p-6" data-id="ef3t75kgf" data-path="src/pages/ELearning.tsx">
              <div className="flex items-center justify-between" data-id="43bo73u0o" data-path="src/pages/ELearning.tsx">
                <div data-id="3fxbtnrzj" data-path="src/pages/ELearning.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="dcvu6zdxm" data-path="src/pages/ELearning.tsx">Study Materials</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="nmb3hum6i" data-path="src/pages/ELearning.tsx">{departments.reduce((sum, dept) => sum + dept.notes, 0)}</p>
                </div>
                <FileText className="w-8 h-8 text-orange-600" data-id="ttv4c02e6" data-path="src/pages/ELearning.tsx" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8" data-id="wlxbocao8" data-path="src/pages/ELearning.tsx">
          {/* Departments Grid */}
          <div className="lg:col-span-2" data-id="wa3r8y0n0" data-path="src/pages/ELearning.tsx">
            <div className="mb-6" data-id="egw2vobm1" data-path="src/pages/ELearning.tsx">
              <h2 className="text-2xl font-bold text-gray-900 mb-2" data-id="8g4yx077u" data-path="src/pages/ELearning.tsx">Departments</h2>
              <p className="text-gray-600" data-id="tu4ilab3a" data-path="src/pages/ELearning.tsx">Select a department to explore course materials and professors</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6" data-id="lr2oqclio" data-path="src/pages/ELearning.tsx">
              {departments.map((department) =>
              <Card
                key={department.id}
                className="cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
                onClick={() => navigate(`/elearning/department/${department.id}`)} data-id="bbk861z1k" data-path="src/pages/ELearning.tsx">

                  <CardHeader data-id="q74vamtu8" data-path="src/pages/ELearning.tsx">
                    <div className="flex items-center justify-between" data-id="kji91wexa" data-path="src/pages/ELearning.tsx">
                      <div className="text-2xl" data-id="amlf4ltof" data-path="src/pages/ELearning.tsx">{department.icon}</div>
                      <Badge className={department.color} data-id="i27rb44wa" data-path="src/pages/ELearning.tsx">
                        {department.professors} Professors
                      </Badge>
                    </div>
                    <CardTitle className="text-lg" data-id="fe0xkcw77" data-path="src/pages/ELearning.tsx">{department.name}</CardTitle>
                    <CardDescription data-id="m9velyd7e" data-path="src/pages/ELearning.tsx">{department.description}</CardDescription>
                  </CardHeader>
                  <CardContent data-id="f7ychft29" data-path="src/pages/ELearning.tsx">
                    <div className="grid grid-cols-3 gap-4 text-center" data-id="02mef7vbp" data-path="src/pages/ELearning.tsx">
                      <div data-id="c2t8mebmu" data-path="src/pages/ELearning.tsx">
                        <p className="text-xl font-bold text-blue-600" data-id="nnvazznzl" data-path="src/pages/ELearning.tsx">{department.students}</p>
                        <p className="text-xs text-gray-600" data-id="g4hcf2dkw" data-path="src/pages/ELearning.tsx">Students</p>
                      </div>
                      <div data-id="eu1qrv64k" data-path="src/pages/ELearning.tsx">
                        <p className="text-xl font-bold text-green-600" data-id="wctp20egx" data-path="src/pages/ELearning.tsx">{department.notes}</p>
                        <p className="text-xs text-gray-600" data-id="naqeu1658" data-path="src/pages/ELearning.tsx">Materials</p>
                      </div>
                      <div data-id="nc4v11t0g" data-path="src/pages/ELearning.tsx">
                        <p className="text-xl font-bold text-purple-600" data-id="lu8oe418h" data-path="src/pages/ELearning.tsx">{department.professors}</p>
                        <p className="text-xs text-gray-600" data-id="smrxpf2ag" data-path="src/pages/ELearning.tsx">Faculty</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6" data-id="bzq89viw2" data-path="src/pages/ELearning.tsx">
            {/* Recent Uploads */}
            <Card data-id="cfsubhb5m" data-path="src/pages/ELearning.tsx">
              <CardHeader data-id="o8r8uxwlt" data-path="src/pages/ELearning.tsx">
                <CardTitle className="flex items-center gap-2" data-id="2g1i9t9al" data-path="src/pages/ELearning.tsx">
                  <TrendingUp className="w-5 h-5" data-id="vra2u55r9" data-path="src/pages/ELearning.tsx" />
                  Recent Uploads
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4" data-id="k64rb32tl" data-path="src/pages/ELearning.tsx">
                {recentUploads.map((upload, index) =>
                <div key={index} className="p-3 bg-gray-50 rounded-lg" data-id="xv4sd55fn" data-path="src/pages/ELearning.tsx">
                    <h4 className="font-medium text-sm" data-id="dj8itysvj" data-path="src/pages/ELearning.tsx">{upload.title}</h4>
                    <p className="text-xs text-gray-600 mt-1" data-id="2axjq2qdk" data-path="src/pages/ELearning.tsx">by {upload.professor}</p>
                    <div className="flex items-center justify-between mt-2" data-id="dy6qh5azp" data-path="src/pages/ELearning.tsx">
                      <Badge variant="outline" className="text-xs" data-id="im8owjosh" data-path="src/pages/ELearning.tsx">
                        {upload.uploadedBy}
                      </Badge>
                      <span className="text-xs text-gray-500" data-id="jq4z427t9" data-path="src/pages/ELearning.tsx">{upload.time}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card data-id="339lv5dlz" data-path="src/pages/ELearning.tsx">
              <CardHeader data-id="07281i5t1" data-path="src/pages/ELearning.tsx">
                <CardTitle data-id="jtggssv0w" data-path="src/pages/ELearning.tsx">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3" data-id="1qwtv0ol6" data-path="src/pages/ELearning.tsx">
                <Button className="w-full justify-start" variant="outline" data-id="guoz0ixob" data-path="src/pages/ELearning.tsx">
                  <Upload className="w-4 h-4 mr-2" data-id="z1v5080y9" data-path="src/pages/ELearning.tsx" />
                  Upload Notes
                </Button>
                <Button className="w-full justify-start" variant="outline" data-id="i80wxxr5u" data-path="src/pages/ELearning.tsx">
                  <FileText className="w-4 h-4 mr-2" data-id="gcgj6e9cv" data-path="src/pages/ELearning.tsx" />
                  Request Material
                </Button>
                <Button className="w-full justify-start" variant="outline" data-id="9mvhrwnpp" data-path="src/pages/ELearning.tsx">
                  <BookOpen className="w-4 h-4 mr-2" data-id="mwgxv6vet" data-path="src/pages/ELearning.tsx" />
                  Browse All Materials
                </Button>
              </CardContent>
            </Card>

            {/* Popular Subjects */}
            <Card data-id="cmgkg3fwr" data-path="src/pages/ELearning.tsx">
              <CardHeader data-id="ruz44iden" data-path="src/pages/ELearning.tsx">
                <CardTitle data-id="teqd1gt1o" data-path="src/pages/ELearning.tsx">Popular This Week</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3" data-id="pfol5l6nc" data-path="src/pages/ELearning.tsx">
                <div className="flex justify-between items-center" data-id="trrvn0tl1" data-path="src/pages/ELearning.tsx">
                  <span className="text-sm" data-id="0yu7svec9" data-path="src/pages/ELearning.tsx">Data Structures</span>
                  <Badge variant="outline" data-id="neguy72p4" data-path="src/pages/ELearning.tsx">45 downloads</Badge>
                </div>
                <div className="flex justify-between items-center" data-id="pms2o60s2" data-path="src/pages/ELearning.tsx">
                  <span className="text-sm" data-id="elejowhrh" data-path="src/pages/ELearning.tsx">Thermodynamics</span>
                  <Badge variant="outline" data-id="5lgkvfeun" data-path="src/pages/ELearning.tsx">38 downloads</Badge>
                </div>
                <div className="flex justify-between items-center" data-id="nim0wapmy" data-path="src/pages/ELearning.tsx">
                  <span className="text-sm" data-id="d4jmi7jnh" data-path="src/pages/ELearning.tsx">Database Systems</span>
                  <Badge variant="outline" data-id="j4l8tk73r" data-path="src/pages/ELearning.tsx">32 downloads</Badge>
                </div>
                <div className="flex justify-between items-center" data-id="ery4wsjh2" data-path="src/pages/ELearning.tsx">
                  <span className="text-sm" data-id="aks2j2676" data-path="src/pages/ELearning.tsx">Control Systems</span>
                  <Badge variant="outline" data-id="xv1xhn4ar" data-path="src/pages/ELearning.tsx">28 downloads</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>);

}