import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, User, FileText, BookOpen, Award, Star } from 'lucide-react';
import Navigation from '@/components/Navigation';

const departmentData: {[key: string]: any;} = {
  computer: {
    name: 'Computer Engineering',
    description: 'Explore the world of programming, algorithms, and software development',
    icon: '💻',
    professors: [
    {
      id: 'sanil-gandhi',
      name: 'Dr. Sanil Gandhi',
      designation: 'Professor & Head of Department',
      specialization: 'Data Structures, Algorithms, Machine Learning',
      experience: '4 years',
      rating: 4.8,
      courses: ['Data Structures', 'Algorithms', 'Machine Learning'],
      materials: 45,
      students: 120
    },
    {
      id: 'pranali-bhosale',
      name: 'Pranali Bhosale',
      designation: 'Assistant Professor',
      specialization: 'Database Management, Web Development',
      experience: '3 years',
      rating: 4.6,
      courses: ['Database Management', 'Web Development', 'Software Engineering'],
      materials: 32,
      students: 95
    },
    {
      id: 'harsha-gaikwad',
      name: 'Harsha Gaikwad',
      designation: 'Assistant Professor',
      specialization: 'Computer Networks, Cybersecurity',
      experience: '3 years',
      rating: 4.7,
      courses: ['Computer Networks', 'Network Security', 'Operating Systems'],
      materials: 28,
      students: 88
    }]

  },
  mechanical: {
    name: 'Mechanical Engineering',
    description: 'Master the principles of mechanics, thermodynamics, and manufacturing',
    icon: '⚙️',
    professors: [
    {
      id: 'rajesh-patil',
      name: 'Dr. Rajesh Patil',
      designation: 'Professor',
      specialization: 'Thermodynamics, Heat Transfer',
      experience: '12 years',
      rating: 4.5,
      courses: ['Thermodynamics', 'Heat Transfer', 'Fluid Mechanics'],
      materials: 38,
      students: 75
    },
    {
      id: 'sneha-kulkarni',
      name: 'Dr. Sneha Kulkarni',
      designation: 'Associate Professor',
      specialization: 'Manufacturing, CAD/CAM',
      experience: '10 years',
      rating: 4.4,
      courses: ['Manufacturing Technology', 'CAD/CAM', 'Production Planning'],
      materials: 29,
      students: 82
    },
    {
      id: 'amit-shah',
      name: 'Dr. Amit Shah',
      designation: 'Professor',
      specialization: 'Mechanical Design, Automotive Engineering',
      experience: '16 years',
      rating: 4.6,
      courses: ['Machine Design', 'Automotive Systems', 'Mechanical Vibrations'],
      materials: 44,
      students: 78
    },
    {
      id: 'kavita-sharma',
      name: 'Dr. Kavita Sharma',
      designation: 'Assistant Professor',
      specialization: 'Materials Science, Metallurgy',
      experience: '7 years',
      rating: 4.3,
      courses: ['Materials Science', 'Metallurgy', 'Engineering Materials'],
      materials: 25,
      students: 68
    }]

  },
  electrical: {
    name: 'Electrical Engineering',
    description: 'Master electrical systems, power generation, and electronic circuits',
    icon: '⚡',
    professors: [
    {
      id: 'ramesh-desai',
      name: 'Dr. Ramesh Desai',
      designation: 'Professor & Head of Department',
      specialization: 'Power Systems, Electrical Machines',
      experience: '18 years',
      rating: 4.7,
      courses: ['Power Systems', 'Electrical Machines', 'Power Electronics'],
      materials: 48,
      students: 95
    },
    {
      id: 'priya-nair',
      name: 'Dr. Priya Nair',
      designation: 'Associate Professor',
      specialization: 'Control Systems, Signal Processing',
      experience: '11 years',
      rating: 4.5,
      courses: ['Control Systems', 'Digital Signal Processing', 'Linear Systems'],
      materials: 36,
      students: 87
    },
    {
      id: 'vikash-gupta',
      name: 'Dr. Vikash Gupta',
      designation: 'Assistant Professor',
      specialization: 'Electronics, VLSI Design',
      experience: '8 years',
      rating: 4.4,
      courses: ['Electronics Circuits', 'VLSI Design', 'Microprocessors'],
      materials: 31,
      students: 73
    }]
  }
};

export default function DepartmentView() {
  const { departmentId } = useParams();
  const navigate = useNavigate();

  const department = departmentData[departmentId as string];

  if (!department) {
    return (
      <div className="min-h-screen bg-gray-50" data-id="zg2n4n2m6" data-path="src/pages/DepartmentView.tsx">
        <Navigation data-id="wp1ri5n2r" data-path="src/pages/DepartmentView.tsx" />
        <div className="max-w-7xl mx-auto p-6" data-id="ylnds0p5a" data-path="src/pages/DepartmentView.tsx">
          <div className="text-center" data-id="a8zf0s1vn" data-path="src/pages/DepartmentView.tsx">
            <h1 className="text-2xl font-bold text-gray-900" data-id="faggdsgn1" data-path="src/pages/DepartmentView.tsx">Department not found</h1>
            <Button onClick={() => navigate('/elearning')} className="mt-4" data-id="6h0gt5h0g" data-path="src/pages/DepartmentView.tsx">
              <ArrowLeft className="w-4 h-4 mr-2" data-id="gyrq84cwd" data-path="src/pages/DepartmentView.tsx" />
              Back to E-Learning
            </Button>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-gray-50" data-id="39qqcxeyt" data-path="src/pages/DepartmentView.tsx">
      <Navigation data-id="kxkbaw5g8" data-path="src/pages/DepartmentView.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="cb909z52h" data-path="src/pages/DepartmentView.tsx">
        {/* Header */}
        <div className="mb-8" data-id="cjb17hsap" data-path="src/pages/DepartmentView.tsx">
          <Button
            variant="ghost"
            onClick={() => navigate('/elearning')}
            className="mb-4" data-id="160kf5mzq" data-path="src/pages/DepartmentView.tsx">

            <ArrowLeft className="w-4 h-4 mr-2" data-id="igstbl4qq" data-path="src/pages/DepartmentView.tsx" />
            Back to E-Learning
          </Button>
          
          <div className="flex items-center gap-4 mb-4" data-id="gjuck5anx" data-path="src/pages/DepartmentView.tsx">
            <div className="text-4xl" data-id="9kmyi8i7o" data-path="src/pages/DepartmentView.tsx">{department.icon}</div>
            <div data-id="cjn59eau8" data-path="src/pages/DepartmentView.tsx">
              <h1 className="text-3xl font-bold text-gray-900" data-id="s08ur2pih" data-path="src/pages/DepartmentView.tsx">{department.name}</h1>
              <p className="text-gray-600" data-id="thook3hjz" data-path="src/pages/DepartmentView.tsx">{department.description}</p>
            </div>
          </div>
        </div>

        {/* Department Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8" data-id="fhfspuxix" data-path="src/pages/DepartmentView.tsx">
          <Card data-id="gpqmqjsqq" data-path="src/pages/DepartmentView.tsx">
            <CardContent className="p-6" data-id="fn2zd8tgj" data-path="src/pages/DepartmentView.tsx">
              <div className="flex items-center justify-between" data-id="2sw7adj8j" data-path="src/pages/DepartmentView.tsx">
                <div data-id="y11fsamv1" data-path="src/pages/DepartmentView.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="tns6nacdq" data-path="src/pages/DepartmentView.tsx">Professors</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="x73nobo3b" data-path="src/pages/DepartmentView.tsx">{department.professors.length}</p>
                </div>
                <User className="w-8 h-8 text-blue-600" data-id="mqhij272d" data-path="src/pages/DepartmentView.tsx" />
              </div>
            </CardContent>
          </Card>
          
          <Card data-id="k2g4kpbar" data-path="src/pages/DepartmentView.tsx">
            <CardContent className="p-6" data-id="ob7em6jid" data-path="src/pages/DepartmentView.tsx">
              <div className="flex items-center justify-between" data-id="3b6cn8ri6" data-path="src/pages/DepartmentView.tsx">
                <div data-id="mynt68l2b" data-path="src/pages/DepartmentView.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="v54bge9fi" data-path="src/pages/DepartmentView.tsx">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="2833cpbu7" data-path="src/pages/DepartmentView.tsx">
                    {department.professors.reduce((sum: number, prof: any) => sum + prof.students, 0)}
                  </p>
                </div>
                <User className="w-8 h-8 text-green-600" data-id="r1in8epl3" data-path="src/pages/DepartmentView.tsx" />
              </div>
            </CardContent>
          </Card>
          
          <Card data-id="bjr7ufqvs" data-path="src/pages/DepartmentView.tsx">
            <CardContent className="p-6" data-id="t7rev22do" data-path="src/pages/DepartmentView.tsx">
              <div className="flex items-center justify-between" data-id="018zr0agd" data-path="src/pages/DepartmentView.tsx">
                <div data-id="98wjxd1vj" data-path="src/pages/DepartmentView.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="us84uh347" data-path="src/pages/DepartmentView.tsx">Study Materials</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="pkbcac9oq" data-path="src/pages/DepartmentView.tsx">
                    {department.professors.reduce((sum: number, prof: any) => sum + prof.materials, 0)}
                  </p>
                </div>
                <FileText className="w-8 h-8 text-purple-600" data-id="j4lwc76in" data-path="src/pages/DepartmentView.tsx" />
              </div>
            </CardContent>
          </Card>
          
          <Card data-id="ocnocjt6s" data-path="src/pages/DepartmentView.tsx">
            <CardContent className="p-6" data-id="1un31ja77" data-path="src/pages/DepartmentView.tsx">
              <div className="flex items-center justify-between" data-id="rzmz69fdr" data-path="src/pages/DepartmentView.tsx">
                <div data-id="em7rbiom9" data-path="src/pages/DepartmentView.tsx">
                  <p className="text-sm font-medium text-gray-600" data-id="34c5y7n69" data-path="src/pages/DepartmentView.tsx">Courses Offered</p>
                  <p className="text-2xl font-bold text-gray-900" data-id="bxfn58p9j" data-path="src/pages/DepartmentView.tsx">
                    {department.professors.reduce((sum: number, prof: any) => sum + prof.courses.length, 0)}
                  </p>
                </div>
                <BookOpen className="w-8 h-8 text-orange-600" data-id="n7o23n949" data-path="src/pages/DepartmentView.tsx" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Professors Grid */}
        <div className="mb-8" data-id="ot1pn6z32" data-path="src/pages/DepartmentView.tsx">
          <h2 className="text-2xl font-bold text-gray-900 mb-6" data-id="03evemch7" data-path="src/pages/DepartmentView.tsx">Faculty Members</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-id="waityjvcx" data-path="src/pages/DepartmentView.tsx">
            {department.professors.map((professor: any) =>
            <Card
              key={professor.id}
              className="cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
              onClick={() => navigate(`/elearning/professor/${professor.id}`)} data-id="fwwv5puta" data-path="src/pages/DepartmentView.tsx">

                <CardHeader className="text-center" data-id="39u8yp9za" data-path="src/pages/DepartmentView.tsx">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center" data-id="32f0bz1x6" data-path="src/pages/DepartmentView.tsx">
                    <span className="text-2xl font-bold text-white" data-id="bufu7gha7" data-path="src/pages/DepartmentView.tsx">
                      {professor.name.split(' ').map((n: string) => n[0]).join('')}
                    </span>
                  </div>
                  <CardTitle className="text-lg" data-id="m62lxqt11" data-path="src/pages/DepartmentView.tsx">{professor.name}</CardTitle>
                  <CardDescription data-id="wy1bhoxxy" data-path="src/pages/DepartmentView.tsx">{professor.designation}</CardDescription>
                  <div className="flex items-center justify-center gap-1 mt-2" data-id="anq6r2zix" data-path="src/pages/DepartmentView.tsx">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" data-id="m3b6rx9za" data-path="src/pages/DepartmentView.tsx" />
                    <span className="text-sm font-medium" data-id="onejfs9m4" data-path="src/pages/DepartmentView.tsx">{professor.rating}</span>
                  </div>
                </CardHeader>
                <CardContent data-id="12b7n58ws" data-path="src/pages/DepartmentView.tsx">
                  <div className="space-y-3" data-id="5096e4qhh" data-path="src/pages/DepartmentView.tsx">
                    <div data-id="bu7wi6axi" data-path="src/pages/DepartmentView.tsx">
                      <p className="text-sm font-medium text-gray-700" data-id="wh4u2j7pm" data-path="src/pages/DepartmentView.tsx">Specialization:</p>
                      <p className="text-sm text-gray-600" data-id="hzevavrpy" data-path="src/pages/DepartmentView.tsx">{professor.specialization}</p>
                    </div>
                    
                    <div data-id="cak69inph" data-path="src/pages/DepartmentView.tsx">
                      <p className="text-sm font-medium text-gray-700" data-id="8v5vcj4xi" data-path="src/pages/DepartmentView.tsx">Experience:</p>
                      <p className="text-sm text-gray-600" data-id="b5h5a2ril" data-path="src/pages/DepartmentView.tsx">{professor.experience}</p>
                    </div>
                    
                    {professor.courses &&
                  <div data-id="py34jddk0" data-path="src/pages/DepartmentView.tsx">
                        <p className="text-sm font-medium text-gray-700 mb-2" data-id="sswyc1yd5" data-path="src/pages/DepartmentView.tsx">Courses:</p>
                        <div className="flex flex-wrap gap-1" data-id="wrafiupeu" data-path="src/pages/DepartmentView.tsx">
                          {professor.courses.slice(0, 2).map((course: string, idx: number) =>
                      <Badge key={idx} variant="outline" className="text-xs" data-id="7umo55zav" data-path="src/pages/DepartmentView.tsx">
                              {course}
                            </Badge>
                      )}
                          {professor.courses.length > 2 &&
                      <Badge variant="outline" className="text-xs" data-id="t6p5ndhhj" data-path="src/pages/DepartmentView.tsx">
                              +{professor.courses.length - 2} more
                            </Badge>
                      }
                        </div>
                      </div>
                  }
                    
                    <div className="grid grid-cols-2 gap-4 pt-3 border-t" data-id="23q1vooog" data-path="src/pages/DepartmentView.tsx">
                      <div className="text-center" data-id="7bl0a1z1b" data-path="src/pages/DepartmentView.tsx">
                        <p className="text-lg font-bold text-blue-600" data-id="vr4lwwf2l" data-path="src/pages/DepartmentView.tsx">{professor.materials}</p>
                        <p className="text-xs text-gray-600" data-id="o862620yk" data-path="src/pages/DepartmentView.tsx">Materials</p>
                      </div>
                      <div className="text-center" data-id="4uoufpgg4" data-path="src/pages/DepartmentView.tsx">
                        <p className="text-lg font-bold text-green-600" data-id="2mth4dii0" data-path="src/pages/DepartmentView.tsx">{professor.students}</p>
                        <p className="text-xs text-gray-600" data-id="5l2745356" data-path="src/pages/DepartmentView.tsx">Students</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>);

}