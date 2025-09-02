import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

// Simulate MySQL database with JSON file
const DATABASE_FILE = path.join(process.cwd(), 'data', 'schools.json');
const IMAGES_DIR = path.join(process.cwd(), 'public', 'schoolImages');

// Initialize database and images directory
async function initializeDatabase() {
  try {
    await fs.access(DATABASE_FILE);
  } catch {
    const dataDir = path.join(process.cwd(), 'data');
    try {
      await fs.access(dataDir);
    } catch {
      await fs.mkdir(dataDir, { recursive: true });
    }
    await fs.writeFile(DATABASE_FILE, JSON.stringify([], null, 2));
  }

  try {
    await fs.access(IMAGES_DIR);
  } catch {
    await fs.mkdir(IMAGES_DIR, { recursive: true });
  }
}

async function readSchools() {
  await initializeDatabase();
  try {
    const data = await fs.readFile(DATABASE_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeSchools(schools: any[]) {
  await fs.writeFile(DATABASE_FILE, JSON.stringify(schools, null, 2));
}

export async function GET() {
  try {
    const schools = await readSchools();
    return NextResponse.json(schools);
  } catch (error) {
    console.error('Error fetching schools:', error);
    return NextResponse.json({ error: 'Failed to fetch schools' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const schoolData = {
      name: formData.get('name') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      contact: formData.get('contact') as string,
      email_id: formData.get('email_id') as string,
    };

    // Handle image upload
    const imageFile = formData.get('image') as File;
    let imagePath = 'default.jpg';

    if (imageFile && imageFile.size > 0) {
      const fileName = `${Date.now()}-${imageFile.name}`;
      const filePath = path.join(IMAGES_DIR, fileName);
      
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      await fs.writeFile(filePath, buffer);
      imagePath = fileName;
    }

    // Read existing schools
    const schools = await readSchools();
    
    // Create new school with auto-incrementing ID
    const newSchool = {
      id: schools.length > 0 ? Math.max(...schools.map((s: any) => s.id)) + 1 : 1,
      ...schoolData,
      image: imagePath,
    };

    // Add to schools array
    schools.push(newSchool);
    
    // Save to file
    await writeSchools(schools);

    return NextResponse.json({ message: 'School added successfully', school: newSchool });
  } catch (error) {
    console.error('Error adding school:', error);
    return NextResponse.json({ error: 'Failed to add school' }, { status: 500 });
  }
}