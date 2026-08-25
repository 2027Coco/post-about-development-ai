// styles.js — отдельный файл со всеми стилями
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: '#f8f9fa',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 16,
  },

  image: {
    width: '100%',
    aspectRatio: 1496 / 240, // 6, 23333
    borderRadius: 16,
    marginBottom: 20,
    backgroundColor: '#e2e8f0',
  },

  content: {
    fontSize: 16,
    lineHeight: 24,
    color: '#334155',
    marginBottom: 24,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  heartIcon: {
    fontSize: 28,
    marginRight: 8,
  },

  likeCount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },

  shareButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
  },

  shareText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  shareMenu: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  
  shareMenuTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 16,
  },
  
  shareMenuItem: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  
  shareMenuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },
  
  shareMenuCancel: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  
  shareMenuCancelText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#64748b',
  },

  authorButton: {
    backgroundColor: '#f1f5f9',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  authorButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },

  authorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#ffffff',
  },

  authorTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
  },

  authorEmoji: {
    fontSize: 56,
    marginBottom: 12,
  },
  
  authorSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 20,
  },
  
  technologyBlock: {
    width: '100%',
    backgroundColor: '#f8fafc',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
  },
  
  technologyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 14,
  },
  
  technologyText: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 8,
  },

  authorText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#475569',
    marginBottom: 30,
  },

  backButton: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
  },

  backButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f172a',
  },
});