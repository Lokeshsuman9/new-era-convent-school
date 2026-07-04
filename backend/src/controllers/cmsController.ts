import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { AppError } from '../middlewares/errorHandler';
import { AuthenticatedRequest } from '../middlewares/auth';

// -------------------------------------------------------------
// HELPER: Slug Generator
// -------------------------------------------------------------
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-'); // Replace multiple - with single -
};

// -------------------------------------------------------------
// NEWS CONTROLLERS
// -------------------------------------------------------------
export const getAllNews = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, status, search, limit = '10', page = '1' } = req.query;
    const take = parseInt(limit as string, 10);
    const skip = (parseInt(page as string, 10) - 1) * take;

    const where: any = {};
    if (category) where.category = category as string;
    if (status) where.status = status as string;
    if (search) {
      where.OR = [
        { title: { contains: search as string } },
        { summary: { contains: search as string } },
      ];
    }

    const newsList = await prisma.news.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take,
      skip,
    });

    const total = await prisma.news.count({ where });

    res.status(200).json({
      status: 'success',
      total,
      page: parseInt(page as string, 10),
      limit: take,
      data: newsList,
    });
  } catch (error) {
    next(error);
  }
};

export const getNewsBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newsItem = await prisma.news.findUnique({
      where: { slug: req.params.slug },
    });

    if (!newsItem) {
      return next(new AppError('News article not found', 404));
    }

    res.status(200).json({
      status: 'success',
      data: newsItem,
    });
  } catch (error) {
    next(error);
  }
};

export const createNews = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, content, summary, featuredImage, category, tags, status } = req.body;

    if (!title || !content || !summary || !featuredImage) {
      return next(new AppError('Missing required fields for news creation', 400));
    }

    const baseSlug = slugify(title);
    let slug = baseSlug;
    let counter = 1;

    // Check slug uniqueness
    while (await prisma.news.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newsItem = await prisma.news.create({
      data: {
        title,
        slug,
        content,
        summary,
        featuredImage,
        category: category || 'General',
        tags,
        status: status || 'DRAFT',
        publishedAt: status === 'PUBLISHED' ? new Date() : null,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'CREATE_NEWS',
        details: `Created news article: ${title}`,
        ipAddress: req.ip,
      },
    });

    res.status(201).json({
      status: 'success',
      data: newsItem,
    });
  } catch (error) {
    next(error);
  }
};

export const updateNews = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, content, summary, featuredImage, category, tags, status } = req.body;
    const id = req.params.id;

    const newsItem = await prisma.news.findUnique({ where: { id } });
    if (!newsItem) {
      return next(new AppError('News article not found', 404));
    }

    const updateData: any = {
      title,
      content,
      summary,
      featuredImage,
      category,
      tags,
      status,
    };

    if (title && title !== newsItem.title) {
      const baseSlug = slugify(title);
      let slug = baseSlug;
      let counter = 1;
      while (await prisma.news.findUnique({ where: { slug, NOT: { id } } })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
      updateData.slug = slug;
    }

    if (status === 'PUBLISHED' && newsItem.status !== 'PUBLISHED') {
      updateData.publishedAt = new Date();
    }

    const updated = await prisma.news.update({
      where: { id },
      data: updateData,
    });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'UPDATE_NEWS',
        details: `Updated news article: ${updated.title}`,
        ipAddress: req.ip,
      },
    });

    res.status(200).json({
      status: 'success',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteNews = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const deleted = await prisma.news.delete({ where: { id } });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'DELETE_NEWS',
        details: `Deleted news article: ${deleted.title}`,
        ipAddress: req.ip,
      },
    });

    res.status(200).json({
      status: 'success',
      message: 'News article successfully deleted',
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// EVENT CONTROLLERS
// -------------------------------------------------------------
export const getAllEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, limit = '10', page = '1' } = req.query;
    const take = parseInt(limit as string, 10);
    const skip = (parseInt(page as string, 10) - 1) * take;

    const where: any = {};
    if (status) where.status = status as string;

    const eventsList = await prisma.event.findMany({
      where,
      orderBy: { date: 'asc' },
      take,
      skip,
    });

    const total = await prisma.event.count({ where });

    res.status(200).json({
      status: 'success',
      total,
      data: eventsList,
    });
  } catch (error) {
    next(error);
  }
};

export const createEvent = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, description, venue, date, time, imageUrl, registrationUrl, status } = req.body;

    if (!title || !description || !venue || !date || !time) {
      return next(new AppError('Missing required fields for event', 400));
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        venue,
        date: new Date(date),
        time,
        imageUrl,
        registrationUrl,
        status: status || 'UPCOMING',
      },
    });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'CREATE_EVENT',
        details: `Created event: ${title}`,
        ipAddress: req.ip,
      },
    });

    res.status(201).json({
      status: 'success',
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEvent = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const { title, description, venue, date, time, imageUrl, registrationUrl, status } = req.body;

    const updated = await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        venue,
        date: date ? new Date(date) : undefined,
        time,
        imageUrl,
        registrationUrl,
        status,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'UPDATE_EVENT',
        details: `Updated event: ${updated.title}`,
        ipAddress: req.ip,
      },
    });

    res.status(200).json({
      status: 'success',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const deleted = await prisma.event.delete({ where: { id } });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'DELETE_EVENT',
        details: `Deleted event: ${deleted.title}`,
        ipAddress: req.ip,
      },
    });

    res.status(200).json({
      status: 'success',
      message: 'Event successfully deleted',
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// NOTICE CONTROLLERS
// -------------------------------------------------------------
export const getAllNotices = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, limit = '20', page = '1' } = req.query;
    const take = parseInt(limit as string, 10);
    const skip = (parseInt(page as string, 10) - 1) * take;

    const where: any = { isVisible: true };
    if (category) where.category = category as string;

    const noticesList = await prisma.notice.findMany({
      where,
      orderBy: { publishedAt: 'desc' },
      take,
      skip,
    });

    const total = await prisma.notice.count({ where });

    res.status(200).json({
      status: 'success',
      total,
      data: noticesList,
    });
  } catch (error) {
    next(error);
  }
};

export const createNotice = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, content, category, fileUrl } = req.body;

    if (!title || !category) {
      return next(new AppError('Title and Category are required for notices', 400));
    }

    const notice = await prisma.notice.create({
      data: {
        title,
        content,
        category,
        fileUrl,
      },
    });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'CREATE_NOTICE',
        details: `Created notice: ${title}`,
        ipAddress: req.ip,
      },
    });

    res.status(201).json({
      status: 'success',
      data: notice,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteNotice = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const deleted = await prisma.notice.delete({ where: { id } });

    await prisma.activityLog.create({
      data: {
        userId: req.user?.id,
        action: 'DELETE_NOTICE',
        details: `Deleted notice: ${deleted.title}`,
        ipAddress: req.ip,
      },
    });

    res.status(200).json({
      status: 'success',
      message: 'Notice successfully deleted',
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// DOWNLOADS CONTROLLERS
// -------------------------------------------------------------
export const getAllDownloads = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category } = req.query;
    const where: any = {};
    if (category) where.category = category as string;

    const downloadsList = await prisma.download.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      status: 'success',
      data: downloadsList,
    });
  } catch (error) {
    next(error);
  }
};

export const createDownload = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, description, category, fileUrl, fileType, fileSize } = req.body;

    if (!title || !category || !fileUrl || !fileType || !fileSize) {
      return next(new AppError('Missing required fields for download', 400));
    }

    const item = await prisma.download.create({
      data: {
        title,
        description,
        category,
        fileUrl,
        fileType,
        fileSize,
      },
    });

    res.status(201).json({
      status: 'success',
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

export const incrementDownloadCounter = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const item = await prisma.download.update({
      where: { id },
      data: { downloadCount: { increment: 1 } },
    });

    res.status(200).json({
      status: 'success',
      data: { downloadCount: item.downloadCount },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDownload = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    await prisma.download.delete({ where: { id } });

    res.status(200).json({
      status: 'success',
      message: 'Download file deleted from records',
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// FACULTY CONTROLLERS
// -------------------------------------------------------------
export const getAllFaculty = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { department } = req.query;
    const where: any = { status: 'ACTIVE' };
    if (department) where.department = department as string;

    const list = await prisma.faculty.findMany({
      where,
      orderBy: { displayOrder: 'asc' },
    });

    res.status(200).json({
      status: 'success',
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

export const createFaculty = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { name, designation, department, qualification, experience, email, bio, photoUrl, displayOrder } = req.body;

    if (!name || !designation || !department || !qualification || !experience) {
      return next(new AppError('Missing required fields for faculty creation', 400));
    }

    const member = await prisma.faculty.create({
      data: {
        name,
        designation,
        department,
        qualification,
        experience,
        email,
        bio,
        photoUrl,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });

    res.status(201).json({
      status: 'success',
      data: member,
    });
  } catch (error) {
    next(error);
  }
};
export const updateFaculty = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const { name, designation, department, qualification, experience, email, photoUrl, displayOrder } = req.body;
    const updated = await prisma.faculty.update({
      where: { id },
      data: {
        name,
        designation,
        department,
        qualification,
        experience,
        email,
        photoUrl,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });
    res.status(200).json({ status: 'success', data: updated });
  } catch (error) {
    next(error);
  }
};

export const deleteFaculty = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    await prisma.faculty.delete({ where: { id } });
    res.status(200).json({ status: 'success', message: 'Faculty member deleted' });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// LEADERSHIP CONTROLLERS
// -------------------------------------------------------------
export const getLeadership = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.leadership.findMany({
      where: { isVisible: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const createLeadership = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { name, designation, qualification, experience, bio, photoUrl, displayOrder } = req.body;
    const member = await prisma.leadership.create({
      data: {
        name,
        designation,
        qualification,
        experience,
        bio,
        photoUrl,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });
    res.status(201).json({ status: 'success', data: member });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// ENQUIRY CONTROLLERS
// -------------------------------------------------------------
export const submitEnquiry = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { type, name, email, phone, subject, message } = req.body;

    if (!type || !name || !phone || !message) {
      return next(new AppError('Missing required enquiry fields', 400));
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        type,
        name,
        email: email || '',
        phone,
        subject,
        message,
      },
    });

    res.status(201).json({
      status: 'success',
      message: 'Enquiry submitted successfully. We will get back to you shortly.',
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

export const getEnquiries = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { type, status } = req.query;
    const where: any = {};
    if (type) where.type = type as string;
    if (status) where.status = status as string;

    const list = await prisma.enquiry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const updateEnquiryStatus = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const { status, adminNotes } = req.body;

    const updated = await prisma.enquiry.update({
      where: { id },
      data: { status, adminNotes },
    });

    res.status(200).json({ status: 'success', data: updated });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// SETTINGS CONTROLLERS
// -------------------------------------------------------------
export const getSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const settings = await prisma.setting.findMany();
    const resultObj: any = {};
    settings.forEach((s) => {
      resultObj[s.key] = s.value;
    });

    res.status(200).json({
      status: 'success',
      data: resultObj,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSettings = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const settingsObject = req.body; // e.g. { school_name: "...", school_phone: "..." }

    for (const key of Object.keys(settingsObject)) {
      const val = settingsObject[key];
      await prisma.setting.upsert({
        where: { key },
        update: { value: val.toString() },
        create: { key, value: val.toString() },
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Website settings updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// GALLERY CONTROLLERS
// -------------------------------------------------------------
export const getGallery = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, type } = req.query;
    const where: any = { isVisible: true };
    if (category) where.category = category as string;
    if (type) where.type = type as string;

    const list = await prisma.galleryItem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const createGalleryItem = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, category, type, url, imageUrl, isFeatured } = req.body;

    if (!title || !category || !type || !url || !imageUrl) {
      return next(new AppError('Missing required fields for gallery item', 400));
    }

    const item = await prisma.galleryItem.create({
      data: {
        title,
        category,
        type,
        url,
        imageUrl,
        isFeatured: isFeatured === true,
      },
    });

    res.status(201).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const deleteGalleryItem = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    await prisma.galleryItem.delete({ where: { id } });
    res.status(200).json({ status: 'success', message: 'Gallery item deleted' });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// FACILITY/INFRASTRUCTURE CONTROLLERS
// -------------------------------------------------------------
export const getFacilities = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.facility.findMany({
      where: { isVisible: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const createFacility = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, description, features, imageUrl, displayOrder } = req.body;
    const item = await prisma.facility.create({
      data: {
        title,
        description,
        features: features ? JSON.stringify(features) : '[]',
        imageUrl,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });
    res.status(201).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const updateFacility = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const { title, description, features, imageUrl, displayOrder } = req.body;
    const updated = await prisma.facility.update({
      where: { id },
      data: {
        title,
        description,
        features: features ? JSON.stringify(features) : '[]',
        imageUrl,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });
    res.status(200).json({ status: 'success', data: updated });
  } catch (error) {
    next(error);
  }
};

export const deleteFacility = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    await prisma.facility.delete({ where: { id } });
    res.status(200).json({ status: 'success', message: 'Facility deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const getInfrastructure = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.infrastructure.findMany({
      where: { isVisible: true },
      orderBy: { displayOrder: 'asc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const createInfrastructure = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, description, imageUrl, displayOrder } = req.body;
    const item = await prisma.infrastructure.create({
      data: {
        title,
        description,
        imageUrl,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });
    res.status(201).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// CAREER CONTROLLERS
// -------------------------------------------------------------
export const getCareers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.career.findMany({
      where: { status: 'OPEN' },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const getAdminCareers = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.career.findMany({
      include: { _count: { select: { applications: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const createCareer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, department, description, eligibility, deadline } = req.body;
    if (!title || !department || !description || !eligibility || !deadline) {
      return next(new AppError('Missing required fields for career position', 400));
    }
    const item = await prisma.career.create({
      data: {
        title,
        department,
        description,
        eligibility,
        deadline: new Date(deadline),
      },
    });
    res.status(201).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const submitApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { careerId, name, email, phone, coverLetter, resumeUrl } = req.body;
    if (!careerId || !name || !email || !phone || !resumeUrl) {
      return next(new AppError('Missing application fields', 400));
    }
    const app = await prisma.jobApplication.create({
      data: {
        careerId,
        applicantName: name,
        applicantEmail: email,
        applicantPhone: phone,
        coverLetter,
        resumeUrl,
      },
    });
    res.status(201).json({ status: 'success', message: 'Application submitted successfully', data: app });
  } catch (error) {
    next(error);
  }
};

export const getApplications = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.jobApplication.findMany({
      include: { career: true },
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// HOMEPAGE SECTIONS CONTROLLER
// -------------------------------------------------------------
export const getHomepageSections = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const sections = await prisma.homepageSection.findMany({
      where: { isVisible: true },
      orderBy: { displayOrder: 'asc' },
    });
    const parsedSections = sections.map((s) => ({
      ...s,
      content: s.content ? JSON.parse(s.content) : null,
    }));
    res.status(200).json({ status: 'success', data: parsedSections });
  } catch (error) {
    next(error);
  }
};

export const updateHomepageSection = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, subtitle, content, isVisible, displayOrder } = req.body;
    const name = req.params.sectionName;

    const section = await prisma.homepageSection.findUnique({ where: { sectionName: name } });
    if (!section) {
      return next(new AppError('Section not found', 404));
    }

    const updated = await prisma.homepageSection.update({
      where: { sectionName: name },
      data: {
        title,
        subtitle,
        content: content ? JSON.stringify(content) : undefined,
        isVisible,
        displayOrder,
      },
    });

    res.status(200).json({
      status: 'success',
      data: {
        ...updated,
        content: updated.content ? JSON.parse(updated.content) : null,
      },
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// ADMIN DASHBOARD SUMMARY STATS
// -------------------------------------------------------------
export const getAdminStats = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const totalEnquiries = await prisma.enquiry.count();
    const newEnquiries = await prisma.enquiry.count({ where: { status: 'NEW' } });
    const facultyCount = await prisma.faculty.count({ where: { status: 'ACTIVE' } });
    const newsCount = await prisma.news.count();
    const eventCount = await prisma.event.count();
    const galleryCount = await prisma.galleryItem.count();
    const downloadsCount = await prisma.download.count();

    const recentLogs = await prisma.activityLog.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    const recentEnquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    res.status(200).json({
      status: 'success',
      data: {
        stats: {
          totalEnquiries,
          newEnquiries,
          facultyCount,
          newsCount,
          eventCount,
          galleryCount,
          downloadsCount,
        },
        recentLogs,
        recentEnquiries,
      },
    });
  } catch (error) {
    next(error);
  }
};

// -------------------------------------------------------------
// DYNAMIC CUSTOM PAGES CONTROLLERS
// -------------------------------------------------------------
export const getAllPages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.page.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    res.status(200).json({ status: 'success', data: list });
  } catch (error) {
    next(error);
  }
};

export const getPageBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const slug = req.params.slug;
    const page = await prisma.page.findUnique({
      where: { slug },
    });
    if (!page) {
      return res.status(404).json({ status: 'fail', message: 'Page not found' });
    }
    res.status(200).json({ status: 'success', data: page });
  } catch (error) {
    next(error);
  }
};

export const createPage = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { title, slug, content, showInHeader, showInFooter, displayOrder } = req.body;
    const item = await prisma.page.create({
      data: {
        title,
        slug: slug.toLowerCase().replace(/[^a-z0-9-_]/g, '-'),
        content,
        showInHeader: showInHeader !== undefined ? !!showInHeader : true,
        showInFooter: showInFooter !== undefined ? !!showInFooter : true,
        displayOrder: displayOrder ? parseInt(displayOrder, 10) : 0,
      },
    });
    res.status(201).json({ status: 'success', data: item });
  } catch (error) {
    next(error);
  }
};

export const updatePage = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const { title, slug, content, showInHeader, showInFooter, displayOrder } = req.body;
    const updated = await prisma.page.update({
      where: { id },
      data: {
        title,
        slug: slug ? slug.toLowerCase().replace(/[^a-z0-9-_]/g, '-') : undefined,
        content,
        showInHeader: showInHeader !== undefined ? !!showInHeader : undefined,
        showInFooter: showInFooter !== undefined ? !!showInFooter : undefined,
        displayOrder: displayOrder !== undefined ? parseInt(displayOrder, 10) : undefined,
      },
    });
    res.status(200).json({ status: 'success', data: updated });
  } catch (error) {
    next(error);
  }
};

export const deletePage = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    await prisma.page.delete({ where: { id } });
    res.status(200).json({ status: 'success', message: 'Page deleted successfully' });
  } catch (error) {
    next(error);
  }
};
